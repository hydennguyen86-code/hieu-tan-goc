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
    { title: { vi: 'Ôn thêm · Nam châm và từ trường', en: 'Optional · Magnets and magnetic fields' }, optional: true,
      optionalLabel: { vi: 'Thêm 3 câu Nam châm nếu có trong đề cương', en: 'Add 3 magnetism questions if on your syllabus' }, ids: [
      ['p7-magnet', 'p-two-s'], ['p7-magnet', 'p-distance'], ['p7-magnet', 'p-compass-end']
    ] },
    /* Sinh, chương VII, Bài 22–27 (quang hợp, hô hấp tế bào): phần Sinh mà trường dạy song song hay kịp ở học kỳ 1.
     * Chỉ lấy câu tự đứng được: không hình, không widget, không dựa vào câu trước, và cả lời phản hồi lẫn lời giải
     * không nhắc thí nghiệm hay trò chơi riêng của bài (bé có thể chưa học bài đó trong app). */
    { title: { vi: 'Ôn thêm · Sinh: trao đổi chất và chuyển hoá năng lượng', en: 'Optional · Biology: metabolism and energy conversion' }, optional: true,
      optionalLabel: { vi: 'Thêm 6 câu Sinh (trao đổi chất và chuyển hoá năng lượng) nếu trường con đã dạy ở học kỳ 1', en: 'Add 6 biology questions (metabolism and energy) if your school taught them in semester 1' }, ids: [
      ['b7-photosynthesis', 'p-saturate'], ['b7-photosynthesis', 'a-shade'], ['b7-photosynthesis', 'a-density'],
      ['b7-respiration', 'p-wet'], ['b7-respiration', 'a-bedroom'], ['b7-respiration', 'a-soil']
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
  KL.semesterExams = KL.semesterExams || {};
  /* The science exam reuses lesson questions; other exams (js/semester-math7.js) carry their own. */
  KL.semesterExams.science7 = {
    id: '', grade: 7, title: TITLE,
    entry: { vi: 'Làm đề ôn · 20 câu', en: 'Start practice · 20 questions' },
    intro: [{ vi: '20 câu · khoảng 30 phút. Làm hết rồi nộp để xem lời giải và điểm từng phần.', en: '20 questions · about 30 minutes. Submit for explanations and a score for each part.' },
      { vi: 'Đề này ôn phần Lý và Hoá. Nếu trường đã dạy phần Sinh ở học kỳ 1, con chọn thêm phần Sinh ở dưới. Cuối đề có 4 bài tự luận (3 điểm): con làm ra giấy, nộp xong mới xem lời giải để tự chấm.', en: 'This covers physics and chemistry. If your school taught biology in semester 1, add the biology part below. The test ends with 4 written problems (3 points): solve them on paper and mark yourself after submitting.' }],
    lessons: groups.reduce(function (all, g) { return all.concat(g.ids.map(function (pair) { return pair[0]; })); }, []),   // borrowed questions: js/app.js loads these lessons first
    groups: function () { return questions().map(function (g, i) { return { title: g.title, optional: !!groups[i].optional, optionalLabel: groups[i].optionalLabel, items: g.items }; }); }
  };
  if (!root.document) return;

  function text(vi, en, tag) { return bi({ vi: vi, en: en }, tag); }

  /* Shared by the semester review below and the monthly mock exams (js/mock-exams.js). */
  /** One mcq as a fieldset of radio buttons. opts: { name, number, grade, order: [original option index…], picked: original index | null }.
   *  Returns { field, inputs: [{ input, choice, index }], feedback }. */
  function questionField(item, opts) {
    var q = item.question;
    var feedback = h('div.semester-feedback', { hidden: true });
    var inputs = [];
    var early = !!(KL.isEarly && KL.isEarly(opts.grade));   // grades 1–2: the same loudspeaker buttons as in a lesson (docs/LOP1-LOP2.md §9)
    function script() { return [q.prompt].concat(opts.order.map(function (index) { return q.options[index].text; })); }
    var field = h('fieldset.card.semester-question', { 'data-semester-question': opts.number }, [
      h('legend', null, [h('span', { text: String(opts.number) + '. ' }), bi(q.prompt, 'span')]),
      early ? ui.speakBtn(script, { act: 'speak-q' }) : null,
      q.figure ? ui.figure(q.figure, { lessonId: item.lesson, grade: opts.grade || 7 }) : null,
      (function () {   // picture answers (grade 3 drills, drills/tnxh3-on-tap.js): a grid of picture cards, the words under each picture
        var pics = q.options.some(function (o) { return o.svg; });
        var labels = opts.order.map(function (index, i) {
          var choice = q.options[index];
          var input = h('input', { type: 'radio', name: opts.name, value: String(i), checked: opts.picked === index ? true : null });
          inputs.push({ input: input, choice: choice, index: index });
          var label = pics ? h('label.semester-option.semester-pic-option', null, [input, ui.optBody(choice)]) : h('label.semester-option', null, [input, bi(choice.text, 'span')]);
          return early ? h(pics ? 'div.opt-cell' : 'div.semester-speak-row', null, [label, ui.speakBtn(choice.text, { act: 'speak-opt' })]) : label;
        });
        return pics ? h('div.semester-pic-options', null, labels) : labels;
      })(), feedback
    ]);
    return { field: field, inputs: inputs, feedback: feedback, early: early };
  }
  /** Feedback after grading: right/wrong, why the chosen option is wrong, the explanation, a link to the lesson. selected may be null (unanswered). */
  function showFeedback(row, selected) {
    var right = row.item.question.options.find(function (choice) { return choice.correct; });
    row.inputs.forEach(function (entry) { entry.input.disabled = true; });
    row.feedback.hidden = false;
    if (selected && selected.choice.correct) row.feedback.appendChild(text('Đúng', 'Correct', 'strong'));
    else {
      if (!selected) row.feedback.appendChild(text('Con chưa chọn câu này.', 'You did not answer this one.', 'p'));
      row.feedback.appendChild(h('div', null, [text('Đáp án đúng', 'Correct answer', 'strong'), bi(right.text, 'p')]));
      if (selected && selected.choice.feedback) row.feedback.appendChild(h('div.semester-why', null, [text('Lựa chọn của con', 'Your choice', 'strong'), bi(selected.choice.feedback, 'p')]));
    }
    row.feedback.appendChild(bi(row.item.question.explain, 'p'));
    if (row.early) row.feedback.appendChild(ui.speakBtn((selected && selected.choice.feedback ? [selected.choice.feedback] : [right.text]).concat([row.item.question.explain]), { act: 'speak-feedback' }));
    var lessonId = row.item.lesson || row.item.review;   // review: own mock-exam question linked to its lesson (js/mock-exams.js)
    if (lessonId && KL.nodes[lessonId]) row.feedback.appendChild(h('a', { href: '#/lesson/' + lessonId, 'data-act': 'review-lesson', 'data-lesson': lessonId },
      row.item.lesson ? bi(KL.nodes[lessonId].title, 'span') : [text('Xem lại bài: ', 'Review the lesson: ', 'span'), bi(KL.nodes[lessonId].title, 'span')]));
    lockedNote(row.feedback, lessonId);
  }
  /** A lesson the learner has not opened yet: say so next to the link, and which lessons open it. */
  function lockedNote(box, lessonId) {
    var p = KL.store && KL.store.active && KL.store.active();
    if (!p || !KL.nodes[lessonId] || !KL.mastery || KL.mastery.isUnlocked(p, lessonId)) return;
    var need = KL.mastery.missingPrereqs(p, lessonId).map(function (id) { return KL.nodes[id].title; });
    var vi = need.map(function (t) { return t.vi; }).join(', '), en = need.map(function (t) { return t.en; }).join(', ');
    box.appendChild(h('p.semester-locked.muted.small', { 'data-role': 'review-locked', 'data-lesson': lessonId }, [ui.icon('lock', 16),
      bi(need.length ? { vi: ' Bài này mở sau khi con học: ' + vi + '.', en: ' This lesson opens after: ' + en + '.' }
        : { vi: ' Bài này chưa mở. Nhờ bố mẹ mở giúp.', en: ' This lesson is not open yet. Ask a parent to open it.' })]));
  }
  KL.semesterReview.examFor = examFor;
  KL.semesterReview.ui = { questionField: questionField, showFeedback: showFeedback };

  function examFor(id) {
    var all = KL.semesterExams;
    return Object.keys(all).map(function (k) { return all[k]; }).filter(function (e) { return (e.id || '') === (id || ''); })[0] || null;
  }

  KL.views.semesterReview = function (main, examId) {
    var exam = examFor(examId);
    if (!exam || KL.store.active().grade !== exam.grade) { root.location.hash = '#/home'; return; }
    var parts = (typeof exam.groups === 'function' ? exam.groups() : exam.groups).map(function (g) {
      return { title: g.title, recap: g.recap, optional: g.optional, optionalLabel: g.optionalLabel, items: g.items.map(function (it) { return it.question ? it : { lesson: it.lesson, question: it }; }) };
    });
    var page = h('article.semester', { 'data-view': 'semester-review', 'data-exam': exam.id || 'science' });
    var status = h('div', { role: 'status', tabindex: '-1' });
    var result = h('section.card', { hidden: true, tabindex: '-1', 'data-role': 'semester-result' });
    var questionsHost = h('div');
    var writtenHost = h('div');
    var form = h('form', { onsubmit: grade }, [questionsHost, writtenHost, status,
      h('button.btn.btn-primary', { type: 'submit', 'data-act': 'semester-submit' }, text('Nộp bài và xem lời giải', 'Submit and see explanations', 'span')), result]);
    var toggles = [], rows = [], solutions = [];   // toggles: one checkbox per optional part, with that part's own label

    function question(item, index, groupIndex) {
      var order = KL.util.shuffle(item.question.options.map(function (o, i) { return i; }));
      var row = questionField(item, { name: 'semester-' + index, number: index, grade: exam.grade, order: order, picked: null });
      rows.push({ field: row.field, inputs: row.inputs, feedback: row.feedback, early: row.early, item: item, group: groupIndex, optional: !!parts[groupIndex].optional });
      return row.field;
    }

    function grade(event) {
      event.preventDefault();
      if (!result.hidden) return;
      var active = rows.filter(function (row) { return !row.optional || parts[row.group].toggle.checked; });
      var missing = active.filter(function (row) { return !row.inputs.some(function (entry) { return entry.input.checked; }); });
      ui.clear(status);
      if (missing.length) {
        status.appendChild(text('Còn ' + missing.length + ' câu chưa trả lời.', missing.length + ' questions are unanswered.', 'p'));
        missing[0].inputs[0].input.focus();
        return;
      }
      var missedSkills = {};
      var scores = parts.map(function () { return { right: 0, total: 0 }; });
      active.forEach(function (row) {
        var selected = row.inputs.find(function (entry) { return entry.input.checked; });
        var score = scores[row.group];
        score.total++;
        if (selected.choice.correct) score.right++;
        showFeedback(row, selected);
        if (exam !== KL.semesterExams.science7 || !KL.today || !row.item.lesson) return;
        var skill = KL.today.skillOf(row.item.lesson, row.item.question.id);
        if (skill.fallback || !KL.today.isScience(skill.course)) return;
        KL.today.addEvidence(KL.store.active(), skill.id, { r: selected.choice.correct ? 'solo' : 'miss',
          q: row.item.question.id, lesson: row.item.lesson, src: 'exam' });
        if (!selected.choice.correct) missedSkills[skill.id] = skill;

      });
      solutions.forEach(function (box) { box.hidden = false; });
      toggles.forEach(function (t) { t.input.disabled = true; });
      form.querySelector('[data-act="semester-submit"]').disabled = true;
      result.hidden = false;
      var main_ = 0, total = 0;
      scores.forEach(function (part, i) { if (!parts[i].optional) { main_ += part.right; total += part.total; } });
      result.appendChild(text('Kết quả đề chính · ' + main_ + '/' + total, 'Main score · ' + main_ + '/' + total, 'h2'));
      result.appendChild(h('ul', null, scores.map(function (part, i) {
        return part.total ? h('li', null, [bi(parts[i].title, 'span'), ' · ' + part.right + '/' + part.total]) : null;
      })));
      if (exam === KL.semesterExams.science7 && KL.today) {
        KL.store.save();
        var missed = Object.keys(missedSkills);
        if (missed.length) result.appendChild(h('section.card', { 'data-role': 'semester-missed-skills' }, [
          text('Luyện phần con vừa sai', 'Practise the skills you missed', 'h3'),
          h('ul', null, missed.map(function (id) {
            return h('li', null, h('a.btn', { href: '#/today/skill/' + id }, bi(missedSkills[id].name)));
          }))
        ]));
      }
      if (solutions.length) result.appendChild(text('Lời giải bài tự luận đã hiện ở phía trên. Con so với bài làm trên giấy rồi tự chấm nhé.', 'Written solutions are shown above. Compare with your paper.', 'p'));
      result.appendChild(h('button.btn', { type: 'button', onclick: function () { ui.clear(main); KL.views.semesterReview(main, examId); root.scrollTo(0, 0); } },
        text('Làm lại đề', 'Try the test again', 'span')));
      result.focus();
    }

    var number = 0;
    parts.forEach(function (part, i) {
      var recap = part.recap ? h('details.semester-recap', { open: true }, [h('summary', null, text('Ôn nhanh', 'Quick recap', 'span')),
        h('ul', null, part.recap.map(function (line) { return h('li', null, bi(line, 'span')); }))]) : null;
      var section = h('section.semester-part', null, [bi(part.title, 'h2'), recap, part.items.map(function (item) {
        return question(item, ++number, i);
      })]);
      questionsHost.appendChild(section);
      if (part.optional) {
        section.hidden = true;
        part.toggle = h('input', { type: 'checkbox', 'data-act': 'semester-optional', 'data-part': String(i) });
        part.toggle.addEventListener('change', function () { section.hidden = !part.toggle.checked; });
        toggles.push({ input: part.toggle, label: part.optionalLabel || exam.optionalLabel });
      }
    });
    if (exam.games && exam.games.length) {   // picture games (classify / order) of a drill: each checks itself, not part of the score
      questionsHost.appendChild(h('section.semester-part.semester-games', { 'data-role': 'drill-games' }, [text('Trò chơi', 'Games', 'h2'),
        text('Kéo, xếp rồi bấm Kiểm tra. Trò chơi tự chấm, không tính vào điểm.', 'Sort or order, then press Check. Games mark themselves and do not count in the score.', 'p'),
        exam.games.map(function (g) { return h('div.card.semester-game', { 'data-game': g.id }, ui.question(g, { ctx: { grade: exam.grade } })); })]));
    }
    if (exam.written && exam.written.length) {
      writtenHost.appendChild(text('Phần tự luận, con làm ra giấy', 'Written part · on paper', 'h2'));
      exam.written.forEach(function (w) {
        var sol = h('div.semester-feedback', { hidden: true, 'data-written-solution': w.id }, [text('Lời giải', 'Solution', 'strong'), bi(w.solution, 'p')]);
        solutions.push(sol);
        writtenHost.appendChild(h('section.card.semester-question', { 'data-written': w.id }, [bi(w.prompt, 'p'), sol]));
      });
    }
    page.appendChild(ui.pageBanner(exam.title, 'cards', null,
      h('a.btn', { href: '#/home' }, [ui.icon('home', 17), text('Về trang chủ', 'Back to home', 'span')])));
    page.appendChild(h('section.card.semester-intro', null, [
      (exam.intro || []).map(function (line) { return bi(line, 'p'); }),
      toggles.map(function (t) { return h('label.semester-option', null, [t.input, bi(t.label, 'span')]); })
    ]));
    page.appendChild(form);
    main.appendChild(page);
  };

  /* Exam entry points now live on the subject cards and subject pages (js/courses.js). */
  var showHome = null;
  if (showHome) KL.views.home = function (main) {
    showHome(main);
    var p = KL.store.active(), home = main.querySelector('.home');
    var all = KL.semesterExams, keys = Object.keys(all).filter(function (k) { return all[k].grade === p.grade; }).reverse();
    keys.forEach(function (k) {
      var exam = all[k];
      home.insertBefore(h('section.card', { 'data-view': 'semester-entry', 'data-exam': exam.id || 'science' }, [
        bi(exam.title, 'h2'), h('a.btn.btn-primary', { href: '#/semester-review' + (exam.id ? '/' + exam.id : '') }, bi(exam.entry, 'span'))
      ]), home.firstChild);
    });
  };
})(typeof window === 'undefined' ? globalThis : window);
