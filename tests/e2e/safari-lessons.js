'use strict';

const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const L = require('./lib');

const steps = ['hook', 'explore', 'why', 'summary', 'practice', 'apply', 'review'];
const output = path.join(os.homedir(), 'smartlearn-qa', 'shots');
const engine = process.env.BROWSER || 'chromium';

async function checkLayout(page) {
  return page.locator('.step-body').evaluate(body => {
    const root = document.documentElement;
    const overlaps = [];
    for (const svg of body.querySelectorAll('svg')) {
      const labels = [...svg.querySelectorAll('text')].filter(el => el.getBoundingClientRect().width > 0);
      for (let i = 0; i < labels.length; i++) {
        const a = labels[i].getBoundingClientRect();
        for (const other of labels.slice(i + 1)) {
          const b = other.getBoundingClientRect();
          const width = Math.min(a.right, b.right) - Math.max(a.left, b.left);
          const height = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
          if (width > 3 && height > Math.min(a.height, b.height) * 0.5) {
            overlaps.push([labels[i].textContent.trim(), other.textContent.trim()]);
          }
        }
      }
    }
    return { overflow: root.scrollWidth - root.clientWidth, overlaps };
  });
}

async function checkDrags(page) {
  return page.locator('.step-body svg [style]:visible').evaluateAll(elements => {
    const results = [];
    const handles = elements.filter(element => element.style.cursor === 'grab');
    function center(element) {
      const rect = element.getBoundingClientRect();
      return { x: rect.x + rect.width / 2, y: rect.y + rect.height / 2 };
    }
    for (const handle of handles) {
      if (!handle.isConnected) continue;
      const svg = handle.ownerSVGElement;
      const from = center(handle);
      const id = handle.getAttribute('data-role') || handle.getAttribute('aria-label') || handle.tagName;
      const touchAction = getComputedStyle(handle).touchAction;
      const atom = id === 'e-0' ? svg.querySelector('[data-atom="1"]') : null;
      // In the default NaCl setup, drop one sodium electron on chlorine.
      if (id === 'e-1') continue;
      const destinations = atom ? [center(atom)] : [
        { x: from.x + 28, y: from.y - 34 },
        { x: from.x - 28, y: from.y + 34 }
      ];
      function send(type, position) {
        handle.dispatchEvent(new PointerEvent(type, {
          bubbles: true, cancelable: true, pointerId: 70, pointerType: 'touch', isPrimary: true,
          buttons: type === 'pointerup' ? 0 : 1, clientX: position.x, clientY: position.y
        }));
      }
      let changed = false;
      for (const to of destinations) {
        const before = svg.innerHTML;
        send('pointerdown', from);
        send('pointermove', to);
        send('pointerup', to);
        changed = svg.innerHTML !== before;
        if (changed) break;
      }
      results.push({ id, touchAction, changed });
    }
    return results;
  });
}

async function checkWidgetTaps(page) {
  const results = [];
  const widgets = page.locator('.step-body [data-widget]');
  for (const widget of await widgets.all()) {
    const button = widget.locator('button:visible:enabled:not([aria-pressed="true"])').first();
    if (!(await button.count())) continue;
    const title = (await button.innerText()).trim();
    await button.evaluate(element => {
      window.__qaWidgetTap = false;
      element.addEventListener('click', () => { window.__qaWidgetTap = true; }, { once: true });
    });
    const before = await widget.innerHTML();
    await button.tap();
    results.push({
      title,
      click: await page.evaluate(() => window.__qaWidgetTap),
      changed: before !== await widget.innerHTML()
    });
  }
  return results;
}

async function audit(viewport) {
  const dir = process.env.SHOTS;
  fs.mkdirSync(dir, { recursive: true });
  const { browser, page } = await L.open({ context: { viewport, isMobile: true, hasTouch: true } });
  const result = [];
  let errors = [];
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  page.on('pageerror', error => errors.push(error.message));

  try {
    const lessons = await page.evaluate(() => KL.manifest.lessons.map(({ id, grade }) => ({ id, grade })));
    const selected = process.env.QA_LESSON ? lessons.filter(lesson => lesson.id === process.env.QA_LESSON) : lessons;
    if (!selected.length) throw new Error('QA_LESSON is missing from the lesson manifest.');
    for (const { id, grade } of selected) {
      await page.goto('file://' + path.join(L.ROOT, 'index.html'));
      await page.waitForSelector('html[data-ready="1"]');
      const profile = page.locator('[data-profile="p' + grade + '"]:visible');
      if (await profile.count()) await profile.tap();
      // The app starts with a grade 3 and a grade 7 profile only: without one of its own grade a lesson does not open.
      else await page.evaluate((g) => {
        const have = KL.store.profiles().find((p) => p.name === 'Be Thu Lop ' + g);
        const p = have || KL.store.createProfile('Be Thu Lop ' + g, g);
        p.unlockAll = true; KL.store.setActive(p.id); KL.store.save();
      }, grade);
      // Use real touchscreen taps wherever the common lesson driver clicks a page selector.
      const click = page.click;
      page.click = (selector, options) => page.locator(selector).first().tap(options);
      const visited = new Set();
      async function record(step) {
        const entry = { lesson: id, step, errors: errors.splice(0), ...await checkLayout(page) };
        visited.add(step);
        await L.shot(page, id + '-' + step);
        if (step === 'explore') {
          entry.drags = await checkDrags(page);
          for (const selector of ['[data-role="mode"] [data-value="image"]', '[data-role="mode"][data-value="compass"]']) {
            const mode = page.locator('[data-widget] ' + selector + ':visible');
            if (await mode.count()) {
              await mode.tap();
              entry.drags.push(...await checkDrags(page));
            }
          }
          entry.widgetTaps = await checkWidgetTaps(page);
          entry.errors.push(...errors.splice(0));
        }
        result.push(entry);
      }
      try {
        await L.runLesson(page, id, { onStep: record });
      } catch (error) {
        result.push({ lesson: id, flowError: error.message, errors: errors.splice(0) });
        for (const step of steps.filter(step => !visited.has(step))) {
          try {
            await page.goto('file://' + path.join(L.ROOT, 'index.html') + '#/lesson/' + id + '/' + step);
            await page.locator('.step-body[data-step="' + step + '"]').waitFor({ timeout: 2500 });
            await record(step);
          } catch (fallback) {
            result.push({ lesson: id, step, unavailable: fallback.message });
          }
        }
      } finally {
        page.click = click;
        fs.writeFileSync(path.join(dir, 'results.json'), JSON.stringify(result, null, 2));
        console.log(engine, viewport.width, id, visited.size + '/7');
      }
    }
  } finally {
    await browser.close();
  }
}

const views = [{ width: 390, height: 844 }, { width: 430, height: 932 }];
const viewport = views.find(view => String(view.width) === (process.env.QA_WIDTH || '390'));
if (!viewport) throw new Error('QA_WIDTH must be 390 or 430.');
const target = process.env.QA_LESSON;
if (target && !/^[a-z0-9-]+$/.test(target)) throw new Error('Invalid QA_LESSON.');
process.env.SHOTS = path.join(output, engine, 'lessons-' + viewport.width, ...(target ? [target] : []));
audit(viewport).catch(error => { console.error(error); process.exitCode = 1; });
