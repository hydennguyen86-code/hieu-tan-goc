/* [AD · B3] Unit tests for KL.loader (js/loader.js): deduplication, dependency order,
 * failure retry, route race guard, file:// relative paths, and lazy default mode.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./helpers');

function setupLoader() {
  const env = load();
  env.run('js/loader.js');
  return env;
}

/** What a real lesson.js does when it runs: registers its lesson. */
function register(KL, src) {
  const m = /^lessons\/([^/]+)\/lesson\.js$/.exec(src);
  if (m) KL.lessons[m[1]] = { id: m[1] };
}

test('KL.loader defaults to lazy mode and rejects invalid IDs safely', async () => {
  const { KL } = setupLoader();
  assert.equal(KL.loader.mode(), 'lazy');
  assert.equal(await KL.loader.ensureLesson('../evil'), false);
  assert.equal(await KL.loader.ensureExam('bad/id'), false);
  assert.equal(await KL.loader.ensureLab(''), false);
});

test('KL.loader deduplicates concurrent requests and preserves widgets.js -> lesson.js order', async () => {
  const { KL } = setupLoader();
  const order = [];
  let releaseWidgets;
  KL.loader._inject = (src) => {
    order.push('start:' + src);
    if (src.endsWith('widgets.js')) {
      return new Promise((resolve) => {
        releaseWidgets = () => { order.push('done:' + src); resolve(true); };
      });
    }
    order.push('done:' + src);
    register(KL, src);
    return Promise.resolve(true);
  };

  const p1 = KL.loader.ensureLesson('m3-mul-div');
  const p2 = KL.loader.ensureLesson('m3-mul-div');
  await new Promise((r) => setTimeout(r, 10));
  assert.deepEqual(order, ['start:lessons/m3-mul-div/widgets.js'], 'lesson.js waits for widgets.js and concurrent call deduplicates');
  releaseWidgets();
  const [r1, r2] = await Promise.all([p1, p2]);
  assert.equal(r1, true);
  assert.equal(r2, true);
  assert.deepEqual(order, [
    'start:lessons/m3-mul-div/widgets.js',
    'done:lessons/m3-mul-div/widgets.js',
    'start:lessons/m3-mul-div/lesson.js',
    'done:lessons/m3-mul-div/lesson.js'
  ]);
  // Cached on third call
  assert.equal(await KL.loader.ensureLesson('m3-mul-div'), true);
  assert.equal(order.length, 4);
});

test('KL.loader cleans up failed loads so subsequent retries succeed', async () => {
  const { KL } = setupLoader();
  let tries = 0;
  KL.loader._inject = (src) => {
    tries++;
    if (tries === 1) return Promise.resolve(false); // first attempt fails (offline)
    return Promise.resolve(true);
  };

  assert.equal(await KL.loader.ensureExam('toan3-t1'), false);
  assert.equal(KL.loader.isLoaded('exams/toan3-t1.js'), false);
  assert.equal(await KL.loader.ensureExam('toan3-t1'), true, 'retry after failure succeeds');
  assert.equal(KL.loader.isLoaded('exams/toan3-t1.js'), true);
});

test('KL.loader supports ensureLessons, ensureDrill, ensureLab, ensureSynthesis, and beginNav race guard', async () => {
  const { KL } = setupLoader();
  const seen = [];
  KL.loader._inject = (src) => { seen.push(src); register(KL, src); return Promise.resolve(true); };

  const res = await KL.loader.ensureLessons(['m3-mul-div', 'm3-fractions', 'm3-mul-div']);
  assert.equal(res.ok, true);
  assert.deepEqual(Array.from(res.loaded), ['m3-mul-div', 'm3-fractions']);
  assert.equal(await KL.loader.ensureDrill('toan7-skills'), true);
  assert.equal(await KL.loader.ensureLab('tc-m3-measure'), true);
  assert.equal(await KL.loader.ensureSynthesis('s09'), true);
  assert.ok(seen.includes('drills/toan7-skills.js'));
  assert.ok(seen.includes('js/labs/tc-m3-measure.js'));
  assert.ok(seen.includes('js/synthesis-content.js'));
  assert.ok(seen.every((s) => !s.startsWith('/') && !/^https?:/.test(s)), 'all paths stay relative for file://');

  const t1 = KL.loader.beginNav();
  assert.equal(KL.loader.isCurrent(t1), true);
  const t2 = KL.loader.beginNav();
  assert.equal(KL.loader.isCurrent(t1), false, 'stale navigation token rejected');
  assert.equal(KL.loader.isCurrent(t2), true);
});

test('a file that arrives but is not the lesson counts as a failure, and a retry fetches it again', async () => {
  const { KL } = setupLoader();
  const seen = [];
  let signedIn = false;
  KL.loader._inject = (src) => { seen.push(src); if (signedIn) register(KL, src); return Promise.resolve(true); };
  assert.equal(await KL.loader.ensureLesson('m3-mul-div'), false, 'e.g. a sign-in page instead of the lesson');
  signedIn = true;
  assert.equal(await KL.loader.ensureLesson('m3-mul-div'), true);
  assert.equal(seen.filter((x) => x === 'lessons/m3-mul-div/lesson.js').length, 2);
});
