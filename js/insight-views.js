/* [Fable] Insight screens: "My mistakes" page, the drill session, the six-skill radar, and the parent summary
 * of both learners (SPEC.md sections 13-14). All numbers come from KL.guard (local, offline).
 */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {};
  var doc = root.document;
  var ui = KL.ui, h = ui.h, bi = ui.bi, t = KL.t, I = KL.i18n, G = KL.guard, S = KL.svg;
  var views = KL.views = KL.views || {};
  var COLORS = { p7: '#2563eb', p3: '#ea580c' };
  var EXTRA = ['#16a34a', '#9333ea', '#db2777', '#0891b2', '#ca8a04', '#4f46e5'];
  /** Kali and Soda keep their colours; every other learner gets the next free colour of the list. */
  function colorOf(p) {
    if (COLORS[p.id]) return COLORS[p.id];
    var others = KL.store.profiles().filter(function (q) { return !COLORS[q.id]; }).map(function (q) { return q.id; });
    return EXTRA[Math.max(0, others.indexOf(p.id)) % EXTRA.length];
  }

  var TIPS = {
    concept: { vi: 'Mở lại bước "Sơ đồ" của các bài đã học và tự kể lại bằng lời của con.', en: 'Reopen the "Big picture" step of past lessons and retell it in your own words.' },
    reason:  { vi: 'Khi làm bài, hãy nói thành tiếng "vì... nên..." trước khi chọn.', en: 'While answering, say "because... so..." out loud before you choose.' },
    apply:   { vi: 'Làm các nhiệm vụ "Thử ở nhà" và kể cho bố mẹ nghe con thấy gì.', en: 'Do the "Try it at home" missions and tell your parents what you saw.' },
    visual:  { vi: 'Với câu có hình, hãy chỉ tay vào hình và đọc từng nhãn trước khi đọc đáp án.', en: 'For picture questions, point at the figure and read every label before the choices.' },
    compute: { vi: 'Viết phép tính và đơn vị ra giấy nháp, đừng nhẩm vội.', en: 'Write the calculation and the units on paper; do not rush it in your head.' },
    care:    { vi: 'Con đọc hết câu hỏi rồi mới bấm. Khi làm sai, con đọc kĩ phần phân tích.', en: 'Read the whole question before clicking; when wrong, read the analysis carefully.' }
  };

  /** Radar chart. series = [{ label, color, data: KL.guard.radar(...) }] */
  function radar(series) {
    var W = 480, H = 310, cx = 240, cy = 155, R = 96, n = G.SKILLS.length;
    var svg = S.create(W, H, { alt: t('skills'), maxWidth: 480 });
    function pt(i, r) { var a = -Math.PI / 2 + i * 2 * Math.PI / n; return { x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) }; }
    function poly(r) { return G.SKILLS.map(function (s, i) { var p = pt(i, r); return p.x.toFixed(1) + ',' + p.y.toFixed(1); }).join(' '); }
    [0.25, 0.5, 0.75, 1].forEach(function (f) { svg.appendChild(S.el('polygon', { points: poly(R * f), fill: f === 1 ? '#f8fafc' : 'none', stroke: '#cbd5e1', 'stroke-width': 1.5 })); });
    svg.insertBefore(svg.lastChild, svg.firstChild);
    G.SKILLS.forEach(function (s, i) {
      var p = pt(i, R), l = pt(i, R + 22);
      svg.appendChild(S.el('line', { x1: cx, y1: cy, x2: p.x, y2: p.y, stroke: '#cbd5e1', 'stroke-width': 1.5 }));
      svg.appendChild(S.biText(l.x, l.y + (l.y < cy ? -6 : 6), s, { size: 12.5, weight: 800, fill: '#1e293b', anchor: Math.abs(l.x - cx) < 10 ? 'middle' : l.x > cx ? 'start' : 'end', gap: 12 }));
    });
    series.forEach(function (se) {
      var pts = G.SKILLS.map(function (s, i) { var v = se.data[s.id].score; return pt(i, R * (v == null ? 0 : Math.max(0.04, v))); });
      svg.appendChild(S.el('polygon', { points: pts.map(function (p) { return p.x.toFixed(1) + ',' + p.y.toFixed(1); }).join(' '), fill: se.color, 'fill-opacity': 0.18, stroke: se.color, 'stroke-width': 3, 'stroke-linejoin': 'round' }));
      G.SKILLS.forEach(function (s, i) {
        var has = se.data[s.id].score != null;
        svg.appendChild(S.el('circle', { cx: pts[i].x, cy: pts[i].y, r: 4.5, fill: has ? se.color : '#fff', stroke: se.color, 'stroke-width': 2 }));
      });
    });
    var legend = h('div.radar-legend', null, G.SKILLS.map(function (s) {
      return h('div.radar-row', { 'data-skill': s.id }, [bi(s, 'span'), h('span.radar-vals', null, series.map(function (se) {
        var v = se.data[s.id].score, key = h('span.radar-key'); key.style.background = se.color;
        return h('span.radar-val', { 'data-series': se.id || '' }, [series.length > 1 ? key : null, series.length > 1 ? h('span.radar-who', { text: se.label }) : null,
          v == null ? bi(t('skillsNoData'), 'span', 'muted small one-line') : h('strong', { text: Math.round(v * 100) + '%' })]);
      }))]);
    }));
    return h('div.radar-wrap', { 'data-radar': '1' }, [h('div', null, svg), legend]);
  }
  ui.radar = radar;

  /** Card for the child's home page. */
  views.skillsCard = function (p) {
    var data = G.radar(p), weak = G.weakest(data);
    var any = G.SKILLS.some(function (s) { return data[s.id].score != null; });
    var skill = weak ? G.SKILLS.filter(function (s) { return s.id === weak; })[0] : null;
    return h('section.card', { 'data-view': 'skills-card' }, [
      h('div.card-head', null, [ui.icon('star', 24), bi(t('skills'), 'h2')]),
      radar([{ label: p.name, color: colorOf(p), data: data }]),
      !any ? bi(t('skillsEmpty'), 'p', 'muted') : null,
      skill ? h('div.fb.fb-info', { 'data-skill-tip': weak }, [ui.icon('bulb', 20), bi({ vi: I.fmt(t('skillTip'), { s: skill.vi, tip: TIPS[weak].vi }).vi, en: I.fmt(t('skillTip'), { s: skill.en, tip: TIPS[weak].en }).en })]) : null
    ]);
  };

  function when(tIso) { var d = new Date(tIso); return d.getDate() + '/' + (d.getMonth() + 1); }
  function promptOf(hit) { return hit.q ? hit.q.prompt : hit.card.front; }

  function groupItem(p, g, withActions) {
    var hit = G.findQuestion(g.lesson, g.q);
    if (!hit) return null;   // its lesson could not be loaded (offline)
    var picked = hit.q && hit.q.options ? Object.keys(g.opts).filter(function (i) { return G.optionOf(hit.q, i); }).map(function (i) {
      return h('div.mist-picked', null, [bi(t('youPicked'), 'span'), doc.createTextNode(' '), bi(G.optionOf(hit.q, i).text, 'span'), doc.createTextNode(' (' + g.opts[i] + '×)')]);
    }) : [];
    var st = g.state || (g.open ? 'red' : 'fixed');
    var stateChip = { red: ['stillOpen', 'chip-no'], yellow: ['stUnderstood', 'chip-mid'], due: ['stDue', 'chip-mid'], fixed: ['allFixed', 'chip-ok'] }[st];
    return h('div.mist-item.mist-' + st + (g.open ? '.mist-item-open' : '.mist-item-fixed'), { 'data-mistake': g.lesson + ':' + g.q, 'data-state': st }, [
      h('div.lesson-meta', null, [bi(t(stateChip[0]), 'span', 'chip ' + stateChip[1]), bi(t('step_' + g.step), 'span', 'chip chip-plain'),
        bi(t('triedTimes', { n: g.count }), 'span', 'chip chip-plain'), h('span.muted.small', { text: when(g.last) })]),
      bi(promptOf(hit), 'div', 'mist-q'), picked,
      withActions ? null : null
    ]);
  }

  /* ---------- "My mistakes" page ---------- */
  views.mistakes = function (main) {
    var p = KL.store.active(), lessons = G.byLesson(p);
    var page = h('div.mist-page', { 'data-view': 'mistakes' }, ui.pageBanner(t('mistakes'), 'bulb', t('mistakesIntro')));
    main.appendChild(page);
    if (!lessons.length) { page.appendChild(h('section.card', null, bi(t('mistakesNone'), 'p'))); return; }
    if (views.childAdvice) page.appendChild(views.childAdvice(p));
    lessons.forEach(function (L) {
      var node = KL.sourceNode(L.lesson);
      page.appendChild(h('section.card.mist-lesson', { 'data-lesson': L.lesson }, [
        h('div.card-head', null, [node.exam && KL.mockExams ? KL.mockExams.chip(node) : views.subjectChip(node.subject), bi(node.title, 'h2')]),
        L.items.map(function (g) { return groupItem(p, g); }),
        h('div.row', null, [
          L.todo ? h('a.btn.btn-primary', { href: '#/drill/' + encodeURIComponent(L.lesson), 'data-act': 'drill' }, [ui.icon('play', 18), bi(t('drill'))])
            : L.open ? bi(t('drillTomorrow'), 'span', 'chip chip-mid') : null,
          node.exam ? h('a.btn.btn-ghost', { href: '#/mock/' + node.exam }, bi(t('seeExam')))   // a mock exam has no "Why?" step
            : h('a.btn.btn-ghost', { href: '#/lesson/' + L.lesson + '/why' }, bi(t('seeWhy')))
        ])
      ]));
    });
  };

  /* ---------- drill: exactly the questions (and cards) of one lesson that went wrong ---------- */
  views.drill = function (main, params) {
    var p = KL.store.active(), id = params.id, node = KL.sourceNode(id), lesson = KL.lessons[id];
    var L = G.byLesson(p).filter(function (x) { return x.lesson === id; })[0];
    if (!node || !(lesson || node.exam) || !L) { main.appendChild(h('section.card', null, [bi(t('mistakesNone'), 'p'), h('a.btn.btn-primary', { href: '#/mistakes' }, bi(t('mistakes')))])); return; }
    var fixedNow = 0, understoodNow = 0, pending = 0;
    var waiting = L.items.filter(function (g) { return g.state === 'yellow'; }).length;   // understood today: asked again from tomorrow
    var doneBox = h('div');
    var page = h('div.lesson', { 'data-view': 'drill', 'data-lesson': id }, [
      h('div.lesson-titlebar', null, [h('a.icon-btn', { href: '#/mistakes' }, ui.icon('prev', 20)), h('div', null, [bi(t('drillTitle'), 'span', 'muted'), bi(node.title, 'h1', 'lesson-h1')])]),
      bi(t('firstOnly'), 'p', 'muted small')
    ]);
    page.style.setProperty('--subj', KL.SUBJECTS[node.subject].color); page.style.setProperty('--subj-soft', KL.SUBJECTS[node.subject].soft);
    main.appendChild(page);
    // The drill session is stored, so leaving and coming back cannot turn a miss into a "first try" (audit N1).
    if (!p.drill || typeof p.drill !== 'object') p.drill = {};
    var sess = p.drill[id] || (p.drill[id] = {});
    var items = L.items.filter(function (g) { return G.isTodo(g) || (sess[g.q] && sess[g.q].done); });   // a question finished in this session stays on screen
    function finished() {
      if (pending > 0) return;
      delete p.drill[id];
      Object.keys(p.pending || {}).forEach(function (k) { if (k.indexOf('D:' + id + ':') === 0) delete p.pending[k]; });
      KL.store.save();
      ui.clear(doneBox).appendChild(h('section.card.center-col', { 'data-drill-done': '1' }, [h('span.big-badge', null, ui.icon('star', 44)), bi(t('drillDone', { n: fixedNow }), 'p', 'big-number-line'),
        understoodNow ? h('p', { 'data-drill-understood': String(understoodNow) }, bi(t('drillUnderstood', { n: understoodNow }))) : null,
        (function () { var left = G.groups(p).filter(function (g) { return g.lesson === id && g.state === 'red'; }).length; return left ? h('p.muted', { 'data-drill-left': String(left) }, bi(t('drillLeft', { n: left }))) : null; })(),
        h('div.row.center', null, [h('a.btn.btn-primary', { href: '#/mistakes' }, bi(t('mistakes'))), h('a.btn.btn-ghost', { href: '#/home' }, bi(t('backHome')))])]));
    }
    if (!items.length) page.appendChild(h('section.card', { 'data-drill-wait': String(waiting) }, bi(t('drillNothingToday'), 'p')));
    items.forEach(function (g, i) {
      var hit = G.findQuestion(id, g.q);
      pending++;
      if (hit.q) {
        var counted = !!(sess[g.q] && sess[g.q].done);
        if (counted) pending--;
        page.appendChild(h('div.q-wrap', null, [h('span.q-num', { text: String(i + 1) }), ui.question(hit.q, { saved: sess[g.q] || null, videos: lesson ? lesson.videos : [], ctx: { lessonId: id, grade: p.grade },
          track: { profile: p, lessonId: id, step: hit.step, mode: 'D' }, onResult: function (r) {
            sess[g.q] = { first: r.first, tries: r.tries, done: r.done };
            if (!r.done || counted) { KL.store.save(); return; }
            counted = true; pending--;
            if (r.first && G.markFixed(p, id, g.q)) {   // only a genuine first try of this session repairs the mistake
              fixedNow++;
              if (KL.today) KL.today.noteFixed(p, id, g.q);   // Toán 7 pilot: ask another question of the same skill a few days later
            } else if (!r.first && G.markUnderstood(p, id, g.q)) understoodNow++;   // right after misses: yellow, asked again from tomorrow
            KL.store.save(); finished();
          } })]));
      } else {
        var gid = KL.srs.gid(id, hit.card.id), crec = KL.srs.ensure(p, id, hit.card.id), rateHost = h('div');
        var wrap = h('div', { 'data-card': gid }, [ui.flipCard(hit.card, { ctx: { lessonId: id, grade: p.grade }, onFlip: function () {
          rateHost.appendChild(ui.ratingBar(KL.srs.preview(crec), function (rating) {
            var before = p.guard.fixed;
            KL.srs.rate(p, gid, rating); ui.clear(rateHost); pending--;
            if (p.guard.fixed > before) fixedNow++;
            KL.store.save(); finished();
          }));
        } }), rateHost]);
        page.appendChild(wrap);
      }
    });
    page.appendChild(doneBox);
    if (pending <= 0) finished();
  };

  /* ---------- parent: both learners side by side ---------- */
  function pct(v) { return v == null ? I.plain(t('skillsNoData')) : Math.round(v * 100) + '%'; }
  views.mistakeSummaryData = function () {
    return { app: 'kid-learning', kind: 'mistake-summary', at: KL.now().toISOString(), learners: KL.store.profiles().map(function (p) {
      var rd = G.radar(p), sm = G.summary(p);
      return { grade: p.grade, effort: sm, skills: rd, mistakes: G.groups(p).filter(function (g) { return G.findQuestion(g.lesson, g.q); }).slice(0, 40).map(function (g) {
        var hit = G.findQuestion(g.lesson, g.q);
        return { lesson: g.lesson, lessonTitle: KL.sourceNode(g.lesson).title.vi, step: g.step, question: g.q, prompt: promptOf(hit).vi, timesWrong: g.count, notFixed: g.open, blindClicks: g.fast, last: g.last,
          wrongChoices: hit.q && hit.q.options ? Object.keys(g.opts).filter(function (i) { return G.optionOf(hit.q, i); }).map(function (i) { return { text: G.optionOf(hit.q, i).text.vi, times: g.opts[i] }; }) : [] };
      }) };
    }) };
  };
  function openItem(x) {
    if (!x.q.prompt) return h('div.open-mine', { 'data-open-answer': x.lesson + ':' + x.q.id }, [bi(KL.sourceNode(x.lesson).title, 'div', 'muted small'), h('div', { text: x.open.text })]);   // lesson not loaded: the child's words only
    return h('details.open-parent', { 'data-open-answer': x.lesson + ':' + x.q.id }, [
      h('summary', null, [bi(KL.sourceNode(x.lesson).title, 'div', 'muted small'), bi(x.q.prompt, 'div')]),
      x.open.said ? bi(t('openWasSaid'), 'div', 'muted small') : h('div.open-mine', { text: x.open.text }),
      bi(t('openScore', { got: x.open.got, n: x.open.n }), 'div', 'open-score'),
      ui.openPoints(x.q.points, x.open.ticks),
      h('div.open-model', null, [bi(t('openModel'), 'strong'), bi(x.q.model, 'div')])
    ]);
  }
  views.parentInsights = function () {
    var ps = KL.store.profiles();
    var radars = ps.map(function (p) { return { id: p.id, label: p.name, color: colorOf(p), data: G.radar(p) }; });
    var common = G.SKILLS.filter(function (s) { return radars.every(function (r) { return r.data[s.id].score != null && r.data[s.id].score < 0.6; }); });
    var cols = ps.map(function (p) {
      var sm = G.summary(p), groups = G.groups(p).slice(0, 5), key = h('span.radar-key'); key.style.background = colorOf(p);
      return h('div', { 'data-insight': p.id }, [
        h('h3', null, [key, doc.createTextNode(p.name)]),
        bi(t('effort'), 'div', 'link-col-title'),
        h('div.radar-legend', null, [['fastRate', sm.fastRate], ['gateRate', sm.gateRate], ['fixedRate', sm.fixedRate]].map(function (x) {
          return h('div.radar-row', { 'data-effort': x[0] }, [bi(t(x[0]), 'span'), h('strong', { text: pct(x[1]) })]);
        })),
        bi(t('mistakes'), 'div', 'link-col-title'),
        groups.length ? groups.map(function (g) { return h('div', null, [bi(KL.sourceNode(g.lesson).title, 'div', 'muted small'), groupItem(p, g)]); }) : bi(t('mistakesNone'), 'p', 'muted small'),
        bi(t('openParent'), 'div', 'link-col-title'),
        (function () { var oa = KL.mastery.openAnswers(p, 5); return oa.length ? h('div', { 'data-open-list': p.id }, oa.map(openItem)) : bi(t('openNone'), 'p', 'muted small'); })()
      ]);
    });
    return h('section.card', { 'data-view': 'parent-insights' }, [
      h('div.card-head', null, bi(t('mistakesBoth'), 'h2')),
      radar(radars),
      h('div.fb.fb-info', null, [ui.icon('bulb', 20), h('div', null, [bi(t('commonWeak'), 'strong'), common.length ? h('div', null, common.map(function (s) { return bi(s, 'span', 'chip chip-warn'); })) : bi(t('noCommonWeak'), 'div', 'muted small')])]),
      h('div.two-col', null, cols),
      h('div.row', null, ui.button(t('exportMistakes'), { act: 'export-mistakes', onClick: function () {
        var blob = new root.Blob([JSON.stringify(views.mistakeSummaryData(), null, 2)], { type: 'application/json' });
        var a = h('a', { href: root.URL.createObjectURL(blob), download: 'kid-learning-mistakes-' + KL.util.dayKey(KL.now()) + '.json' });
        doc.body.appendChild(a); a.click(); doc.body.removeChild(a);
      } }))
    ]);
  };
})(typeof window !== 'undefined' ? window : globalThis);
