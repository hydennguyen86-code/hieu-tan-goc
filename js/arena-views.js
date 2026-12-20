/* [Fable] "Achievements" page (badge cabinet + fair weekly contest + achievement code) and the parent AI card. */
(function (root) {
  'use strict';
  var KL = root.KL = root.KL || {};
  var doc = root.document;
  var ui = KL.ui, h = ui.h, bi = ui.bi, t = KL.t, I = KL.i18n, R = KL.rewards, A = KL.ai;
  var views = KL.views = KL.views || {};

  /** Called on every route: records new badges and celebrates them. */
  views.celebrate = function (p) {
    var fresh = R.sync(p);
    if (!fresh.length) return;
    KL.store.save();
    fresh.forEach(function (b) { ui.toast({ vi: 'Huy hiệu mới: ' + b.vi + '!', en: 'New badge: ' + b.en + '!' }, 'ok'); });
    if (KL.svg.reducedMotion()) return;
    var burst = h('div.burst', { 'aria-hidden': 'true' });
    for (var i = 0; i < 18; i++) { var s = h('span'); s.style.setProperty('--a', (i * 20) + 'deg'); s.style.setProperty('--c', ['#f59e0b', '#2563eb', '#16a34a', '#db2777'][i % 4]); burst.appendChild(s); }
    doc.body.appendChild(burst);
    root.setTimeout(function () { if (burst.parentNode) burst.parentNode.removeChild(burst); }, 1600);
  };

  views.arena = function (main) {
    var p = KL.store.active(), state = KL.store.state;
    var page = h('div.arena-page', { 'data-view': 'arena' }, ui.pageBanner(t('arena'), 'star'));
    main.appendChild(page);

    /* C4: Unified 4-dimension achievement overview (zero schema changes: separates Effort, Understanding, Retention, Contest). */
    var ids = KL.graph.forGrade(p.grade);
    var solidN = ids.filter(function (id) { return KL.mastery.isPassed(p, id); }).length;
    var masteredN = ids.filter(function (id) { return KL.mastery.state(p, id) === 'mastered'; }).length;
    var retainedSkills = KL.skillGraph && KL.today ? KL.today.SKILLS.filter(function (s) {
      return KL.today.coursesOf(p).indexOf(s.course) >= 0 && KL.skillGraph.trace(p, s.id).kind === 'retained';
    }).length : 0;
    var qgToday = KL.quickGold ? KL.quickGold.today(p) : 0;
    var streakN = R.streak(p, KL.now());
    var mine0 = R.week(p);
    page.appendChild(h('section.card.rewards-unified', { 'data-view': 'rewards-unified' }, [
      h('div.card-head', null, [ui.icon('star', 24), bi({ vi: 'Bức tranh thành tích của ' + p.name, en: p.name + '’s achievement picture' }, 'h2')]),
      bi({ vi: 'Tách rõ nỗ lực, mức độ hiểu, ghi nhớ sau ôn và thi đua tuần (làm nhiều lượt không thay cho hiểu sâu).',
        en: 'Separates effort, understanding, long-term memory and weekly contest (more clicks never replace deep understanding).' }, 'p', 'muted small'),
      h('div.stat-row', null, [
        h('div.stat', { 'data-dim': 'effort' }, [h('span.stat-value', { text: streakN + 'd · ' + qgToday }), bi({ vi: 'Nỗ lực (chuỗi ngày · huy chương hôm nay)', en: 'Effort (streak · medals today)' }, 'span', 'stat-label')]),
        h('div.stat', { 'data-dim': 'mastery' }, [h('span.stat-value', { text: solidN + '/' + ids.length }), bi({ vi: 'Mức độ hiểu (bài đã vững)', en: 'Understanding (solid lessons)' }, 'span', 'stat-label')]),
        h('div.stat', { 'data-dim': 'retention' }, [h('span.stat-value', { text: masteredN + ' · ' + retainedSkills }), bi({ vi: 'Ghi nhớ sau ôn (bài nhớ lâu · kỹ năng ôn đúng)', en: 'Retention (mastered · re-checked)' }, 'span', 'stat-label')]),
        h('div.stat', { 'data-dim': 'contest' }, [h('span.stat-value', { text: String(mine0.total) }), bi({ vi: 'Thi đua tuần công bằng', en: 'Fair weekly contest' }, 'span', 'stat-label')])
      ])
    ]));

    /* weekly contest */
    var board = R.board(state), mine = R.week(p), top = Math.max(1, board[0].total);
    var codeOut = R.codeId(p.id) ? h('input.text-input.code-input', { type: 'text', readonly: true, value: R.makeCode(p), 'data-role': 'my-code', 'aria-label': I.plain(t('myCode')) }) : null;
    var codeIn = h('input.text-input.code-input', { type: 'text', placeholder: 'KL-…', 'data-role': 'rival-code', 'aria-label': I.plain(t('rivalCode')) });
    var codeMsg = h('div', { 'aria-live': 'polite' });
    page.appendChild(h('section.card', { 'data-view': 'board' }, [
      h('div.card-head', null, [ui.icon('star', 24), bi(t('weekBoard'), 'h2')]),
      bi(t('weekFair'), 'p', 'muted small'),
      h('div.board', null, board.map(function (row, i) {
        var bar = h('span.board-bar'); bar.style.width = (row.total > 0 ? Math.max(4, Math.round(100 * row.total / top)) : 0) + '%'; bar.style.background = KL.isPrimary((KL.store.profile(row.id) || {}).grade) ? '#ea580c' : '#2563eb';
        return h('div.board-row' + (row.id === p.id ? '.board-me' : ''), { 'data-board': row.id, 'data-total': row.total }, [
          h('span.board-rank', { text: String(i + 1) }), views.avatar(state.profiles[row.id], 22),
          h('span.board-name', null, [h('strong', { text: row.name }), bi(t('grade', { n: row.grade }), 'span', 'chip'), row.source === 'code' ? bi(t('fromCode'), 'span', 'chip chip-plain') : null]),
          h('span.board-track', null, bar), h('strong.board-total', { text: String(row.total) })
        ]);
      })),
      h('div.stat-row', null, [['days', mine.raw.days, 'pDays'], ['solid', mine.raw.solid, 'pSolid'], ['reviews', mine.raw.reviews, 'pReviews'], ['fixed', mine.raw.fixed, 'pFixed'], ['understood', mine.raw.understood, 'pUnderstood'], ['blind', mine.raw.blind, 'pBlind']].map(function (x) {
        return h('div.stat', { 'data-part': x[0] }, [h('span.stat-value', { text: (mine.parts[x[0]] > 0 ? '+' : '') + mine.parts[x[0]] }), bi(t(x[2], { n: x[1] }), 'span', 'stat-label')]);
      })),
      bi(t('weekChallenges'), 'h3'),
      h('div.challenges', null, mine.challenges.map(function (c) {
        return h('div.challenge' + (c.done ? '.challenge-done' : ''), { 'data-challenge': c.id }, [ui.icon(c.done ? 'check' : 'clock', 20), bi(c, 'span.challenge-text'.split('.')[0], 'challenge-text'), h('strong.challenge-count', { text: c.have + '/' + c.need }), c.done ? h('span.chip.chip-ok', { text: '+20' }) : null]);
      })),
      bi(t('codeTitle'), 'h3'), bi(t('codeHelp'), 'p', 'muted small'),
      codeOut ? h('div.row', null, [bi(t('myCode'), 'label'), codeOut, ui.button(t('copy'), { kind: 'small', act: 'copy-code', onClick: function () {
        codeOut.select(); try { if (root.navigator.clipboard) root.navigator.clipboard.writeText(codeOut.value); else doc.execCommand('copy'); } catch (e) { /* selection stays for manual copy */ }
        ui.toast(t('copied'), 'ok'); } })]) : null,
      h('div.row', null, [bi(t('rivalCode'), 'label'), codeIn, ui.button(t('enter'), { kind: 'small', act: 'import-code', onClick: function () {
        ui.clear(codeMsg);
        try { R.importCode(state, p.id, codeIn.value); KL.store.save(); ui.clear(main); views.arena(main); }
        catch (e) { codeMsg.appendChild(h('div.fb.fb-no', { 'data-code-error': e.message }, bi(t('codeErr_' + (['format', 'checksum', 'own', 'week'].indexOf(e.message) >= 0 ? e.message : 'format'))))); }
      } })]), codeMsg
    ]));

    /* badge cabinet */
    var list = R.badges(p);
    page.appendChild(h('section.card', { 'data-view': 'badges' }, [
      h('div.card-head', null, [ui.icon('star', 24), bi(t('badges'), 'h2'), h('span.chip', { text: list.filter(function (b) { return b.earned; }).length + '/' + list.length })]),
      bi(t('badgesIntro'), 'p', 'muted small'),
      h('div.badge-grid', null, list.map(function (b) {
        var pr = h('span.progress', null, h('span.progress-bar', { style: 'display:block;width:' + Math.round(100 * b.have / b.need) + '%' }));
        return h('div.medal' + (b.earned ? '.medal-on' : ''), { 'data-badge': b.badge.id, 'data-earned': b.earned ? '1' : '0' }, [
          h('span.badge-medal', null, ui.icon(b.earned ? b.badge.icon : 'lock', 30)),
          bi(b.badge, 'strong'), bi({ vi: b.badge.dvi, en: b.badge.den }, 'span', 'muted small'),
          b.earned ? null : pr, h('span.muted.small', { text: b.have + '/' + b.need })
        ]);
      }))
    ]));
  };

  /* ---------- parent: AI settings + analysis ---------- */
  function analysisBox(res) {
    return h('div.ai-result', { 'data-ai-source': res.source }, [
      h('div.lesson-meta', null, [bi(t(res.source === 'ai' ? 'aiMade' : 'aiLocal'), 'span', 'chip ' + (res.source === 'ai' ? 'chip-warn' : 'chip-plain'))]),
      res.error ? h('div.fb.fb-no', { 'data-ai-error': '1' }, bi(res.error)) : null,
      bi(t('aiCauses'), 'strong'), h('ul', null, res.parent.rootCauses.map(function (x) { return h('li', { text: x }); })),
      bi(t('aiActions'), 'strong'), h('ol', null, res.parent.actions.map(function (x) { return h('li', { text: x }); })),
      res.parent.reviewLessons.length ? h('p', null, [bi(t('aiReview'), 'strong'), doc.createTextNode(' ' + res.parent.reviewLessons.join('; '))]) : null,
      h('p.muted', null, [bi(t('aiChild'), 'strong'), doc.createTextNode(' ' + res.child)])
    ]);
  }
  views.parentAI = function (rerender) {
    var s = A.settings(), msg = h('div', { 'aria-live': 'polite' });
    var key = h('input.text-input', { type: 'password', autocomplete: 'off', placeholder: s.key ? A.maskedKey() : 'sk-ant-…', 'data-role': 'ai-key', 'aria-label': 'API key' });
    var model = h('input.text-input', { type: 'text', value: s.model, 'data-role': 'ai-model', 'aria-label': 'Model id' });
    var grade = h('input', { type: 'checkbox', checked: s.gradeExplain ? true : null, 'data-role': 'ai-explain' });
    function say(ok, text) { ui.clear(msg).appendChild(h('div.fb.' + (ok ? 'fb-ok' : 'fb-no'), { 'data-ai-msg': ok ? 'ok' : 'err' }, bi(text))); }
    var results = h('div.two-col');
    KL.store.profiles().forEach(function (p) {
      var slot = h('div', { 'data-ai-profile': p.id }, [h('h3', { text: p.name }), analysisBox(A.localAnalysis(p))]);
      if (A.configured()) slot.appendChild(ui.button(t('aiRun'), { kind: 'small', act: 'ai-run', onClick: function (e) {
        e.currentTarget.disabled = true;
        A.analyze(p).then(function (res) { ui.clear(slot); ui.add(slot, [h('h3', { text: p.name }), analysisBox(res)]); if (res.source === 'ai') A.setChildAdvice(p.id, res.child); });
      } }));
      results.appendChild(slot);
    });
    return h('section.card', { 'data-view': 'parent-ai' }, [
      h('div.card-head', null, bi(t('aiTitle'), 'h2')),
      bi(t('aiIntro'), 'p'),
      A.hosted() ? h('div.fb.' + (A.configured() ? 'fb-ok' : 'fb-info'), { 'data-ai-server': A.configured() ? 'ready' : 'missing' }, [ui.icon('lock', 20), bi(A.configured()
        ? { vi: 'API key Claude đã có trên máy chủ (file API-KEY.txt). Key không bao giờ gửi về trình duyệt.', en: 'The Claude API key is on the server (API-KEY.txt). It is never sent to the browser.' }
        : { vi: 'Chưa có API key. Trên máy chủ, mở file API-KEY.txt trong thư mục Smartlearn, dán key, lưu, rồi tải lại trang này.', en: 'No API key yet. On the server, open API-KEY.txt in the Smartlearn folder, paste the key, save, then reload this page.' })])
        : h('div.fb.fb-info', null, [ui.icon('lock', 20), bi(t('aiWarn'))]),
      A.hosted() ? null : h('div.row', null, [h('label', { text: 'API key' }), key, h('label', { text: 'Model' }), model]),
      A.hosted() && KL.family.aiLocal ? h('div.row', { 'data-ai-engine-row': '1' }, [bi(t('aiEngine'), 'label'), h('select.text-input', { 'data-role': 'ai-engine', onchange: function (e) { A.save({ engine: e.target.value }); say(true, t('aiEngineSaved')); } },
        ['auto', 'local', 'claude'].map(function (k) { return h('option', { value: k, selected: s.engine === k ? true : null, text: I.plain(t('aiEngine_' + k)) }); })), bi(t('aiEngineNote'), 'p', 'muted small')]) : null,
      h('label.switch', null, [grade, bi(t('aiExplainOpt'))]),
      h('div.row', null, [
        A.hosted() ? null : ui.button(t('save'), { kind: 'primary', act: 'ai-save', onClick: function () { var patch = { model: model.value.trim() || A.DEFAULTS.model, gradeExplain: grade.checked }; if (key.value.trim()) patch.key = key.value.trim(); A.save(patch); rerender(); } }),
        ui.button(t('aiTest'), { act: 'ai-test', disabled: !A.configured(), onClick: function () { say(true, t('aiTesting')); A.testConnection().then(function () { say(true, t('aiOk')); }, function (e) { say(false, e.bi || { vi: String(e.message), en: String(e.message) }); }); } }),
        A.hosted() ? null : ui.button(t('aiDelete'), { kind: 'danger', act: 'ai-delete', disabled: !A.configured(), onClick: function () { A.clearKey(); rerender(); } }),
        h('span.muted.small', { 'data-ai-usage': '1', text: A.configured() ? A.usage().count + '/' + s.dailyLimit : '' })
      ]), msg,
      bi(t('aiAnalysis'), 'h3'), results
    ]);
  };
  /** Friendly advice for the child's own mistakes page (AI text cached by the parent's last analysis, else local rules). */
  views.childAdvice = function (p) {
    var cached = A.childAdvice(p.id);
    return h('div.fb.fb-info', { 'data-child-advice': cached ? 'ai' : 'local' }, [ui.icon('bulb', 20), h('div', null, [h('span', { text: cached ? cached.text : A.localAnalysis(p).child }), cached ? bi(t('aiMade'), 'span', 'chip chip-warn') : null])]);
  };
})(typeof window !== 'undefined' ? window : globalThis);
