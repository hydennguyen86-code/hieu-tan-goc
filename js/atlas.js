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

  // A curriculum dependency is directional. A shared idea is not a lock.
  function bridges(grade, course) {
    var seen = new Set(), pairs = [];
    KL.nodeOrder.forEach(function (a) {
      links(a).forEach(function (edge) {
        var b = edge.lesson, x = KL.nodes[a], y = KL.nodes[b];
        if (!y || !edge.note || a === b) return;
        if (course) {
          if (KL.courses.ofLesson(a) !== course || KL.courses.ofLesson(b) !== course) return;
        } else {
          if (x.subject === y.subject || (x.grade !== grade && y.grade !== grade)) return;
          if (KL.courses.ofLesson(a).id.replace(/\d+$/, '') === KL.courses.ofLesson(b).id.replace(/\d+$/, '')) return;
        }
        var key = [a,b].sort().join('/');
        if (!seen.has(key)) pairs.push({ a:a, b:b, note:edge.note });
        seen.add(key);
      });
    });
    if (!course && grade === 7 && !seen.has('m7-proportional/p7-speed')) {
      pairs.push({ a:'p7-speed', b:'m7-proportional', note: {vi:'Khi tốc độ không đổi, quãng đường tỉ lệ thuận với thời gian.', en:'At constant speed, distance is proportional to time.'} });
    }
    return pairs.sort(function (x,y) {
      function same(e) { return Number(KL.nodes[e.a].grade === KL.nodes[e.b].grade); }
      return same(y) - same(x);
    });
  }

  function endpoint(p, id) {
    var c = KL.courses.ofLesson(id);
    var link = h('a.route-stop', { href: '#/lesson/' + id }, [
      h('span.atlas-name', null, [ui.icon(c.icon, 20), bi(c.title)]),
      bi(KL.nodes[id].title, 'strong'), ui.statusChip(M.state(p,id))
    ]);
    link.style.setProperty('--course-soft', c.soft);
    link.style.setProperty('--course-color', c.color);
    return link;
  }

  function illustration(id) {
    var steps = KL.lessons[id].steps;
    var fig = [steps.hook.figure,steps.apply.figure].find(function (f) { return f && f.svg && f.alt; });
    if (!fig) return null;
    // Each SVG has its own document, so reused gradient and marker IDs cannot collide.
    return h('img.route-picture', { loading:'lazy', alt:KL.i18n.plain(fig.alt),
      src:'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(fig.svg.replace(/<svg(?![^>]*xmlns=)/,'<svg xmlns="http://www.w3.org/2000/svg"')) });
  }

  function bridgeCard(p, edge) {
    var model = KL.atlasFigures(edge);
    var a = endpoint(p, edge.a), b = endpoint(p, edge.b);
    if (model) {
      model.appendChild(h('div.model-links',null,[a,h('span.route-arrow',{text:'↔','aria-hidden':'true'}),b]));
      return model;
    }
    [a,b].forEach(function (el,i) {
      var pic = illustration(i ? edge.b : edge.a);
      if (pic) el.querySelector('strong').after(pic);
    });
    return h('article.route-pair', null, [
      a, h('div.route-why', null, [
        h('span.route-arrow', { text:'↔', 'aria-hidden':'true' }), bi(edge.note)
      ]), b
    ]);
  }

  function gallery(p, pairs) {
    var cards = pairs.map(function (pair) { return bridgeCard(p,pair); });
    var featured = cards.filter(function (el) { return el.matches('.model-card'); });
    var related = cards.filter(function (el) { return el.matches('.route-pair'); });
    return [featured,related];
  }

  function subjectMap(p, course) {
    var ids = KL.courses.lessons(course), pairs = bridges(course.grade,course);
    var paths = ids.filter(function (id) { return KL.nodes[id].prerequisites.length; });
    // Join adjacent dependencies only when the next lesson has a single prerequisite.
    // Keep forks and joins explicit so siblings never appear to require one another.
    function children(id) {
      return KL.graph.leadsTo(id).filter(function (other) { return ids.indexOf(other) >= 0; });
    }
    function chain(id) {
      var before = KL.nodes[id].prerequisites;
      if (before.length === 1 && paths.indexOf(before[0]) >= 0 && children(before[0]).length === 1) return null;
      var stops = [h('div.route-sources', null, before.map(function (source) {
        return endpoint(p,source);
      }))];
      while (id) {
        stops.push(h('span.route-arrow', {text:'→','aria-hidden':'true'}), endpoint(p,id));
        var next = children(id);
        id = next.length === 1 && KL.nodes[next[0]].prerequisites.length === 1 ? next[0] : null;
      }
      return h('div.route-chain',null,stops);
    }
    return h('section.route-map', null, [
      bi(course.full,'h2'),
      pairs.length ? label('Các ý liên hệ với nhau thế nào?', 'How do the ideas connect?', 'h3') : null,
      gallery(p,pairs),
      paths.length ? label('Học bài nào trước?', 'What comes first?', 'h3') : null,
      paths.length ? label('Học đủ các bài trước mũi tên để mở bài tiếp theo.', 'Complete all lessons before an arrow to unlock the next one.', 'p') : null,

      paths.map(chain),
      !paths.length && !pairs.length ? label('Các bài có thể học độc lập. Chọn một bài bên dưới.', 'These lessons can be taken independently. Pick one below.', 'p') : null
    ]);
  }

  function journey(p, ids, next) {
    var passed = ids.filter(function (id) { return M.isPassed(p,id); }).length;
    var active = ids.filter(function (id) { return M.state(p,id) === 'started'; }).length;
    var retry = ids.filter(function (id) { return M.state(p,id) === 'needs-work'; }).length;
    function stat(n, vi, en) { return h('div', null, [h('strong',{text:String(n)}), label(vi,en)]); }
    return h('section.route-summary', null, [
      label('Hành trình học tập · Lớp ' + p.grade,'Learning journey · Grade ' + p.grade,'h2'),
      h('div.route-stats',null,[
        stat(passed + '/' + ids.length,'Bài đã đạt','Lessons passed'), stat(active,'Đang học','In progress'),
        stat(retry,'Cần luyện thêm','Need practice'),
        h('a',{href:'#/review'},stat(KL.srs.due(p).length,'Thẻ đến hạn ôn','Cards due'))
      ]),
      next ? h('a.route-next',{href:'#/lesson/' + next},[
        ui.icon('play',20),label('Gợi ý tiếp theo','Up next'),bi(KL.nodes[next].title,'strong')
      ]) : null
    ]);
  }

  KL.views.map = function (main, params) {
    var p = KL.store.active(), all = params.all;
    var ids = KL.graph.forGrade(all ? null : p.grade);
    var recommended = M.recommended(p);
    var selected = ids.indexOf(params.focus) >= 0 ? params.focus : recommended || ids[0];
    var subject = params.mode === 'subject', cross = params.mode === 'cross';
    var prefix = '#/map/' + (all ? 'all' : subject ? 'subject' : 'grade') + '/';
    var diagram = h('div.route-diagram');
    function choice(mode, href, vi, en) {
      return h('a', { href:href, 'aria-current': (subject ? 'subject' : cross ? 'cross' : 'journey') === mode ? 'page' : null }, label(vi,en));
    }
    var nav = h('nav.route-nav',null,[
      choice('journey','#/map','Hành trình học tập','Learning journey'),
      choice('subject','#/map/subject/' + (all ? recommended || '' : selected || ''),'Bản đồ từng môn','Subject maps'),
      choice('cross','#/map/cross','Liên hệ liên môn','Across subjects')
    ]);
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
      h('div.atlas-head', null, [bi(t('map'), 'h1'), subject || cross ? null : toggle]), nav,
      menu, picker, diagram, h('div.atlas-body', null, [panels, detail])
    ]);
    main.appendChild(page);
    if (cross) {
      var gradeChoice = Number(params.focus) || p.grade;
      var pairs = bridges(gradeChoice);
      var gradeList = h('div.atlas-menu',null,KL.GRADES.map(function (grade) {
        return h('button',{type:'button','aria-pressed':String(grade === gradeChoice),onclick:function () {
          location.hash = '#/map/cross/' + grade;
        }},bi(t('grade',{n:grade})));
      }));
      page.querySelector('.atlas-body').remove();
      picker.remove();
      ui.add(diagram,[gradeList, label('Một ý, hai môn học','One idea, two subjects','h2'),
        pairs.length ? null : label('Lớp này chưa có liên hệ được giải thích. Con thử chọn lớp khác nhé.', 'No explained connections yet. Try another grade.', 'p'),
        gallery(p,pairs)]);
      return;
    }
    if (!all && !subject) nav.after(journey(p,ids,recommended));
    if (!selected) { page.appendChild(bi(t('gradeSoon'), 'p')); return; }

    var tabs = [], rows = new Map();
    var compact = window.matchMedia('(max-width: 850px)');
    var expanded = Boolean(params.focus && !subject);
    function inspect(id, navigate) {
      expanded = navigate ? (id !== selected || !expanded) : false;
      selected = id;
      var course = KL.courses.ofLesson(id);
      if (subject && diagram.dataset.course !== course.id) {
        diagram.dataset.course = course.id;
        ui.clear(diagram);
        diagram.appendChild(subjectMap(p,course));
      }
      if (!all) nav.children[1].href = '#/map/subject/' + id;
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
        history.replaceState(history.state, '', prefix + id);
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
      history.replaceState(history.state, '', prefix + id);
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
    if (!subject && params.focus === selected) { expanded = true; placeDetail(); }
    if (window.ResizeObserver) new ResizeObserver(placeDetail).observe(page);
  };
})(window.KL);
