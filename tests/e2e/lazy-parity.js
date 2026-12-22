'use strict';
/* Lazy lesson loading must show exactly what preloading every lesson shows.
 * A learner with progress, mistakes, follow-ups and own-words answers is built once, then every screen is opened twice:
 * with every lesson loaded beforehand, and with the default (each page loads what it needs). Words, links and pictures must match.
 * Guards against code that reads KL.lessons[...] on a page whose lessons js/app.js did not load: such a page looks fine
 * but silently drops mistakes, follow-ups or counts.
 * Default: grades 3 and 7. LAZY_GRADES=1,2,3,4,5,6,7,8,9 checks all of them. */
const assert = require('node:assert/strict');
const L = require('./lib');
const GRADES = (process.env.LAZY_GRADES || '3,7').split(',').map(Number);
const URL0 = 'file://' + L.ROOT + '/index.html';

/** Runs in the page (all lessons loaded): one learner who studied, one brand new, per grade. */
function seed(grades) {
  const KL = window.KL, real = KL.now, out = [];
  const daysAgo = (d) => { const t = new Date(Date.now() - d * 864e5); KL.now = () => new Date(t); };
  for (const g of grades) {
    out.push({ g, id: KL.store.createProfile('Moi ' + g, g).id, fresh: true });
    const p = KL.store.createProfile('Hoc ' + g, g);
    KL.graph.forGrade(g).slice(0, 14).forEach((id, i) => {
      daysAgo(12 - i % 6);
      const lesson = KL.lessons[id], rec = KL.mastery.start(p, id), nPractice = lesson.steps.practice.questions.length;
      KL.mastery.scoredQuestions(lesson).forEach((q, k) => {
        const ok = (k + i) % 4 !== 0, r = { first: ok, tries: ok ? 1 : 2, done: true };
        if (q.type === 'open') r.open = { text: 'Con nghi vay ' + id, said: false, got: 1, n: 2, ticks: [true, false] };
        KL.mastery.recordAnswer(p, id, 'answers', q.id, r);
        if (q.type === 'open') return;
        if (!ok) {
          KL.guard.logMistake(p, { lesson: id, step: k < nPractice ? 'practice' : 'apply', q: q.id, opt: q.options ? q.options.findIndex((o) => !o.correct) : null, type: q.type });
          if ((k + i) % 8 === 0) { KL.guard.markFixed(p, id, q.id); KL.today.noteFixed(p, id, q.id); }
        }
        KL.today.noteAnswer(p, id, q.id, r);
      });
      if (i < 10) {
        rec.stepsDone = KL.STEPS.slice();
        (lesson.steps.review.cards || []).forEach((c) => KL.srs.ensure(p, id, c.id));
        KL.mastery.finish(p, id);
      } else rec.stepsDone = KL.STEPS.slice(0, 3);
    });
    out.push({ g, id: p.id });
  }
  KL.now = real;
  KL.store.save();
  return { raw: localStorage.getItem(KL.store.KEY), learners: out,
    skills: KL.today.SKILLS.map((s) => ({ id: s.id, course: s.course, lesson: s.lesson })),
    exams: Object.values(KL.semesterExams).filter((e) => !/^luyen-/.test(e.id || '')).map((e) => ({ id: e.id || '', g: e.grade })) };
}

function routesFor(s, who) {
  const mine = s.skills.filter((x) => new RegExp('^[a-z]+' + who.g + '-').test(x.lesson));
  const list = ['#/home', '#/map', '#/mistakes', '#/arena'];
  [...new Set(mine.map((x) => x.course))].forEach((c) => list.push('#/subject/' + c, '#/today/where/' + c, '#/today/variant/' + c, '#/today/mix/' + c));
  if (who.fresh) return list;
  list.push('#/review');
  if (mine.length) list.push('#/today/skill/' + mine[0].id, '#/lesson/' + mine[0].lesson, '#/drill/' + mine[0].lesson, '#/map/grade/' + mine[0].lesson);
  return list.concat(s.exams.filter((e) => e.g === who.g).map((e) => '#/semester-review/' + e.id));
}

/** all: load every lesson first (what the app did at boot before lazy loading). */
async function openPage(browser, s, id, all) {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
  const page = await context.newPage(), errors = [];
  await page.addInitScript(([raw]) => {
    if (!localStorage.getItem('kl.v1')) localStorage.setItem('kl.v1', raw);
    let n = 1; Math.random = () => { n = (n * 16807) % 2147483647; return n / 2147483647; };   // same shuffles on both sides
  }, [s.raw]);
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error' && !/net::ERR/.test(m.text())) errors.push(m.text().slice(0, 200)); });
  await page.goto(URL0);
  await page.waitForSelector('html[data-ready="1"]', { timeout: 60000 });
  await page.evaluate(async ([x, every]) => { KL.store.setActive(x); if (every) await KL.loader.ensureLessons(KL.nodeOrder); }, [id, all]);
  return { context, page, errors };
}
/** Opens one route from the same saved state and returns what is on screen. */
async function look(t, s, id, route) {
  t.errors.length = 0;
  await t.page.evaluate(async ([raw, who, to]) => {
    localStorage.setItem('kl.v1', raw); KL.store.load(); KL.store.setActive(who);
    let n = 1; Math.random = () => { n = (n * 16807) % 2147483647; return n / 2147483647; };
    if (location.hash === to) KL.app.route(); else location.hash = to;
    await new Promise((r) => setTimeout(r, 40));
    for (let i = 0; i < 200 && document.querySelector('[data-route-loading]'); i++) await new Promise((r) => setTimeout(r, 25));
    await new Promise((r) => setTimeout(r, 40));
  }, [s.raw, id, route]);
  const seen = await t.page.evaluate(() => {
    const main = document.getElementById('view');
    return { hash: location.hash, words: main.textContent.split(/\s+/).filter(Boolean).sort().join(' '), pictures: main.querySelectorAll('img:not(.route-picture),svg').length,
      links: [...document.querySelectorAll('a[href^="#/"]')].map((a) => a.getAttribute('href')).sort().join(' '), badges: document.querySelector('.nav') ? document.querySelector('.nav').textContent : '' };
  });
  seen.errors = t.errors.slice(0, 2).join(' / ');
  return seen;
}
/** The words one side has and the other lacks, for a readable failure. */
function wordDiff(a, b) {
  const count = (t) => t.split(' ').reduce((m, w) => m.set(w, (m.get(w) || 0) + 1), new Map()), x = count(a), y = count(b);
  const only = (p, q) => [...p.keys()].filter((w) => p.get(w) > (q.get(w) || 0)).slice(0, 12).join(' ');
  return 'missing [' + only(x, y) + '] extra [' + only(y, x) + ']';
}

(async () => {
  const boot = await L.open(), browser = boot.browser;
  try {
    await boot.page.evaluate(async () => { await KL.loader.ensureLessons(KL.nodeOrder); });
    const s = await boot.page.evaluate(seed, GRADES);
    let screens = 0;
    const bad = [], queue = s.learners.slice();
    await Promise.all([0, 1].map(async () => {
      for (let who = queue.shift(); who; who = queue.shift()) {
        const eager = await openPage(browser, s, who.id, true);
        const routes = routesFor(s, who);
        for (const route of routes) {
          // a fresh page per route: a lesson loaded for the previous screen must not hide a missing load
          const lazy = await openPage(browser, s, who.id, false);
          assert.equal(await lazy.page.evaluate(() => Object.keys(KL.lessons).length), 0, 'lazy boot loads no lesson');
          const a = await look(eager, s, who.id, route), b = await look(lazy, s, who.id, route);
          screens++;
          const at = 'grade ' + who.g + (who.fresh ? ' new ' : ' studied ') + route + ': ';
          if (a.words !== b.words) bad.push(at + wordDiff(a.words, b.words));
          for (const k of ['hash', 'pictures', 'links', 'badges', 'errors']) if (a[k] !== b[k]) bad.push(at + k + ' ' + String(a[k]).slice(0, 160) + ' | ' + String(b[k]).slice(0, 160));
          await lazy.context.close();
        }
        await eager.context.close();
      }
    }));
    assert.deepEqual(bad, [], 'screens that differ under lazy loading');

    // The parents' report quotes missed questions: same text, and offline it still opens (without the texts it cannot load).
    const studied = s.learners.filter((x) => !x.fresh).pop();
    const parent = async (all, offline) => {
      const t = await openPage(browser, s, studied.id, all);
      if (offline) await t.page.evaluate(() => { KL.loader._inject = () => Promise.resolve(false); });   // every download fails
      await t.page.evaluate(() => { location.hash = '#/home'; });
      await L.enterParent(t.page);
      const words = await t.page.evaluate(() => [...document.querySelectorAll('[data-view="parent-insights"],[data-parent-weekly]')].map((x) => x.textContent).join(' ').split(/\s+/).sort().join(' '));
      const quotes = await t.page.locator('[data-insight] [data-mistake]').count();
      assert.deepEqual(t.errors, [], 'parent page errors' + (all ? ' all' : '') + (offline ? ' offline' : ''));
      await t.context.close();
      return { words, quotes };
    };
    const [pe, pl, po] = [await parent(true), await parent(false), await parent(false, true)];
    assert.ok(pe.quotes > 0, 'the report quotes missed questions');
    assert.equal(pl.words, pe.words, 'parents see the same report');
    assert.equal(po.quotes, 0, 'offline: the page opens without the quotes');

    // Pictures on the cross-subject map arrive when their card comes near the screen.
    const m = await openPage(browser, s, studied.id, false);
    await m.page.evaluate((g) => { location.hash = '#/map/cross/' + g; }, studied.g);
    await m.page.waitForSelector('.route-pair', { state: 'attached' });
    await m.page.evaluate(() => { document.querySelectorAll('details').forEach((d) => { d.open = true; }); document.querySelector('.route-pair').scrollIntoView(); });
    await m.page.waitForSelector('.route-pair .route-picture', { state: 'attached' });
    assert.deepEqual(m.errors, [], 'map errors');
    await m.context.close();
    console.log('lazy-parity: ' + screens + ' screens match (grades ' + GRADES.join(', ') + '), parents page online + offline, map pictures on scroll OK');
  } finally { await browser.close(); }
})().catch((e) => { console.error(e); process.exit(1); });
