/* The overview follows the curriculum. Only manifest prerequisites control locks. */
(function (KL) {
  'use strict';
  var ui = KL.ui, h = ui.h, bi = ui.bi, t = KL.t, M = KL.mastery;
  function label(vi, en, tag, cls) { return bi({ vi: vi, en: en }, tag, cls); }

  function links(id) {
    var steps = KL.lessons[id] && KL.lessons[id].steps;
    return steps && steps.summary && steps.summary.links || [];
  }

  function connections(p, id) {
    var node = KL.nodes[id], after = KL.graph.leadsTo(id);
    var notes = {};
    links(id).forEach(function (edge) { notes[edge.lesson] = edge.note; });
    var related = new Set(KL.graph.relatedOf(id).concat(Object.keys(notes)));
    node.prerequisites.concat(after, [id]).forEach(function (other) { related.delete(other); });
    var missing = M.missingPrereqs(p, id);
    var canPractise = KL.today.coursesOf(p).indexOf(KL.courses.ofLesson(id).id) >= 0;
    var skills = canPractise ? KL.today.SKILLS.filter(function (s) { return s.lesson === id; }) : [];

    function group(title, ids, icon) {
      var rows = ids.filter(function (other) { return KL.nodes[other]; });
      if (!rows.length) return null;
      return h('section.atlas-group', null, [
        h('h4', null, [ui.icon(icon, 18), title]),
        rows.map(function (other) {
          var target = KL.nodes[other];
          var reverse = links(other).find(function (edge) { return edge.lesson === id; });
          var note = notes[other] || (reverse && reverse.note);
          return h('a.atlas-link', { href: '#/lesson/' + other }, [
            h('span.atlas-context', null, [
              KL.views.subjectChip(target.subject),
              target.grade !== node.grade ? bi(t('grade', { n: target.grade })) : null,
              M.isPassed(p, other) ? ui.icon('check', 18) : null
            ]),
            bi(target.title, 'strong'),
            note ? bi(note, 'span', 'atlas-note') : null
          ]);
        })
      ]);
    }

    return [
      group(bi(t('linkBefore')), node.prerequisites, 'up'),
      h('div.atlas-focus', null, [
        ui.statusChip(M.state(p, id)), bi(node.title, 'h3'),
        h('a.btn.btn-primary', { href: '#/lesson/' + id }, [
          missing.length && !M.isUnlocked(p, id) ? label('Cách mở bài', 'How to unlock') :
            label('Vào bài', 'Open lesson'), ui.icon('next', 18)
        ])
      ]),
      group(bi(t('linkAfter')), after, 'down'),
      group(label('Kết nối trong môn', 'In this subject'), Array.from(related).filter(function (x) {
        return KL.nodes[x] && KL.nodes[x].subject === node.subject;
      }), 'map'),
      group(label('Liên hệ liên môn', 'Across subjects'), Array.from(related).filter(function (x) {
        return KL.nodes[x] && KL.nodes[x].subject !== node.subject;
      }), 'map'),
      skills.length ? h('section.atlas-group', null, [
        label('Luyện kỹ năng', 'Practise skills', 'h4'),
        skills.map(function (s) {
          return h('a.atlas-link', { href: '#/today/skill/' + s.id }, bi(s.name));
        })
      ]) : null
    ];
  }

  KL.views.map = function (main, params) {
    var p = KL.store.active(), all = params.all;
    var ids = KL.graph.forGrade(all ? null : p.grade);
    var recommended = M.recommended(p);
    var selected = ids.indexOf(params.focus) >= 0 ? params.focus : recommended || ids[0];
    var picker = h('div.atlas-courses');
    var panels = h('div.atlas-panels');
    var detail = h('aside.atlas-detail', { id: 'atlas-detail', tabindex: '-1' });
    var menu = h('div.atlas-menu');
    var toggle = h('label.switch', null, [
      h('input', { type: 'checkbox', checked: all, onchange: function () {
        location.hash = all ? '#/map' : '#/map/all';
      } }), bi(t('mapAllGrades'))
    ]);
    var page = h('div.map-page.atlas', null, [
      h('div.atlas-head', null, [bi(t('map'), 'h1'), toggle]),
      menu, picker, h('div.atlas-body', null, [panels, detail])
    ]);
    main.appendChild(page);
    if (!selected) { page.appendChild(bi(t('gradeSoon'), 'p')); return; }

    var tabs = [], rows = new Map();
    var compact = window.matchMedia('(max-width: 850px)');
    var expanded = Boolean(params.focus);
    function inspect(id, navigate) {
      expanded = navigate ? (id !== selected || !expanded) : false;
      selected = id;
      var course = KL.courses.ofLesson(id);
      tabs.forEach(function (item) {
        item.button.hidden = item.course.grade !== course.grade;
        item.button.setAttribute('aria-pressed', String(item.course === course));
        item.panel.hidden = item.course !== course;
        if (!item.panel.hidden && panels.firstChild !== item.panel) panels.prepend(item.panel);
      });
      menu.querySelectorAll('button').forEach(function (button) {
        button.setAttribute('aria-pressed', String(+button.dataset.gradeChoice === course.grade));
      });
      rows.forEach(function (row, key) {
        row.classList.toggle('atlas-current', key === id);
        row.querySelector('button').setAttribute('aria-pressed', String(key === id && (!compact.matches || expanded)));
      });
      page.style.setProperty('--atlas-color', course.color);
      page.style.setProperty('--atlas-soft', course.soft);
      var row = rows.get(id);
      ui.clear(detail);
      ui.add(detail, connections(p, id));
      placeDetail();
      detail.scrollTop = 0;
      if (navigate) {
        history.replaceState(history.state, '', '#/map/' + (all ? 'all' : 'grade') + '/' + id);
        if (compact.matches || row.getBoundingClientRect().top > innerHeight) {
          row.scrollIntoView({ block: 'start' });
        } else {
          detail.scrollIntoView({ block: 'nearest' });
        }
      }
    }

    function lessonRow(id) {
      var state = M.state(p, id), node = KL.nodes[id];
      var icon = state === 'locked' ? 'lock' : M.isPassed(p, id) ? 'check' : 'play';
      var row = h('div.atlas-row', null, [
        h('a.map-node', { href: '#/lesson/' + id, 'data-lesson': id, 'data-state': state }, [
          h('span.atlas-dot', null, ui.icon(icon, 18)),
          h('span.atlas-caption', null, [
            bi(node.title, 'strong'),
            h('span.atlas-context', null, [ui.statusChip(state),
              node.foundation ? bi(t('foundation'), 'span', 'chip chip-found') : null,
              id === recommended ? label('Gợi ý hôm nay', 'Suggested today', 'span', 'atlas-tip') : null])
          ])
        ]),
        h('button.atlas-inspect', { type: 'button', 'aria-controls': 'atlas-detail', onclick: function () {
          inspect(id, true);
        } }, [ui.icon('map', 18), label('Liên hệ', 'Connections')])
      ]);
      rows.set(id, row);
      return row;
    }

    function placeDetail() {
      detail.hidden = compact.matches && !expanded;
      rows.get(selected).querySelector('button').setAttribute('aria-pressed', String(!detail.hidden));
      var anchor = compact.matches ? rows.get(selected) : panels;
      if (anchor && anchor.nextElementSibling !== detail) anchor.after(detail);
    }
    function show(id) {
      inspect(id, false);
      history.replaceState(history.state, '', '#/map/' + (all ? 'all' : 'grade') + '/' + id);
    }
    var grades = all ? KL.GRADES : [p.grade];
    grades.forEach(function (grade) {
      KL.courses.forGrade(grade).forEach(function (course) {
        var lessons = KL.courses.lessons(course);
        if (!lessons.length) return;
        var passed = lessons.filter(function (id) { return M.isPassed(p, id); }).length;
        var focus = ['started', 'needs-work', 'available'].map(function (state) {
          return lessons.find(function (id) { return M.state(p, id) === state; });
        }).find(Boolean) || lessons[0];
        var button = h('button.atlas-course', { 'data-course': course.id, type: 'button', onclick: function () { show(focus); } }, [
          h('span.atlas-name', null, [ui.icon(course.icon, 24), bi(course.title, 'strong')]),
          label(passed + '/' + lessons.length + ' bài đã vững', passed + '/' + lessons.length + ' lessons mastered'),
          h('progress', { value: passed, max: lessons.length, 'aria-hidden': 'true' })
        ]);
        button.style.setProperty('--course-color', course.color);
        button.style.setProperty('--course-soft', course.soft);
        picker.appendChild(button);
        var panel = h('section.atlas-panel', null, KL.courses.chapters(course).map(function (chapter) {
          if (!chapter.ids.length) return null;
          return h('section.atlas-chapter', null, [
            bi(chapter.title, 'h2'), chapter.ids.map(lessonRow)
          ]);
        }));
        panels.appendChild(panel);
        tabs.push({ course: course, button: button, panel: panel, focus: focus });
      });
    });
    if (all) {
      grades.forEach(function (grade) {
        var first = tabs.find(function (item) { return item.course.grade === grade; });
        if (first) menu.appendChild(h('button', { type: 'button', 'data-grade-choice': grade,
          onclick: function () { show(first.focus); } }, bi(t('grade', { n: grade }))));
      });
    }
    inspect(selected, false);
    if (params.focus === selected) { expanded = true; placeDetail(); }
    if (window.ResizeObserver) new ResizeObserver(placeDetail).observe(page);
  };
})(window.KL);
