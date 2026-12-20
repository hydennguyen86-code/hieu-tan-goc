/* Text in pictures is big enough on a phone (AGENTS.md, "Lỗi hay gặp" 4): on a 390 px screen every Vietnamese label
 * drawn in a lesson figure or widget is at least 14 px tall, and widget HTML labels (wk-label, buttons) too.
 *   real size = getComputedStyle(text).fontSize × (shown SVG width ÷ viewBox width)   (not the bounding box: the stroke
 *   halo makes it taller than it is)
 * Static figures are drawn in the same boxes the lesson uses (picture tiles, plain figures); every widget is opened and
 * each of its buttons pressed once, so labels that only appear after a click are measured too.
 * Scope: Toán 4–9 and KHTN 6–9 (default FIG_FONT=math+science; math or science alone; all for every lesson;
 *   FIG_FONT=m7-angles,m8-slope for a list).
 *   PLAYWRIGHT_PATH=<dir>/node_modules/playwright-core CHROME_PATH=<chrome> node tests/e2e/fig-font.js
 */
'use strict';
const path = require('path');
const L = require('./lib');

const MIN = 14;
const URL = 'file://' + path.join(L.ROOT, 'index.html');

(async () => {
  const { browser, page, errors } = await L.open({ viewport: 'phone' });
  await page.goto(URL + '#/');
  await page.waitForSelector('html[data-ready="1"]');
  const scope = process.env.FIG_FONT || 'math+science';
  const ids = await page.evaluate((scope) => (window.KL.nodeOrder || []).filter((id) =>
    scope === 'all' ? true : scope === 'math' ? /^m[4-9]-/.test(id) : scope === 'science' ? /^[pcb][6-9]-/.test(id)
      : scope === 'math+science' ? /^(m[4-9]|[pcb][6-9])-/.test(id) : scope.split(',').includes(id)).sort(), scope);
  if (!ids.length) {
    await browser.close();
    console.error('fig-font: manifest scope "' + scope + '" matched 0 lessons');
    process.exit(1);
  }
  const bad = [];
  const errAt = [];
  for (const id of ids) {
    const nErr = errors.length;
    const found = await page.evaluate(async ({ id, MIN }) => {
      const KL = window.KL, out = {}, view = document.getElementById('view'), grade = (KL.nodes[id] || {}).grade || 7;
      if (!KL.lessons[id] && KL.loader && typeof KL.loader.ensureLesson === 'function') {
        await KL.loader.ensureLesson(id);
      }
      if (!KL.lessons[id]) { out['missing lesson content (not loaded)'] = 0; return out; }
      document.documentElement.setAttribute('data-grade', String(grade));
      const wait = (ms) => new Promise((r) => setTimeout(r, ms));
      const note = (where, text, px) => { const k = where + ' «' + text.slice(0, 30) + '»'; out[k] = Math.min(out[k] || 99, Math.round(px * 10) / 10); };
      const measure = (root, where) => {
        root.querySelectorAll('svg text').forEach((t) => {
          if (t.closest('.en') || t.classList.contains('en') || !t.textContent.trim() || !t.getClientRects().length) return;
          const svg = t.ownerSVGElement, r = svg.getBoundingClientRect(), vb = svg.viewBox && svg.viewBox.baseVal;
          const px = parseFloat(getComputedStyle(t).fontSize) * r.width / ((vb && vb.width) || r.width);
          if (px < MIN) note(where, t.textContent.trim(), px);
        });
        root.querySelectorAll('.widget .wk-label, .widget .wk-seg button, .widget .wk-btn').forEach((el) => {
          if (el.closest('.en') || !el.getClientRects().length || !el.textContent.trim()) return;
          const px = parseFloat(getComputedStyle(el).fontSize);
          if (px < MIN) note(where + ' html', el.textContent.trim(), px);
        });
      };
      const statics = [], widgets = [];
      (function walk(v, w) {
        if (!v || typeof v !== 'object') return;
        if (Array.isArray(v)) return v.forEach((x, i) => walk(x, w));
        if (typeof v.svg === 'string') statics.push({ f: v, w, tile: /items|keyPoints/.test(w) });
        if (typeof v.widget === 'string') widgets.push(v);
        Object.keys(v).forEach((k) => k !== 'svg' && walk(v[k], w + '.' + k));
      })(KL.lessons[id].steps, '');
      for (const s of statics) {
        view.innerHTML = '<div class="step-body"><div class="chain-box"><div class="chain-pic"><div class="' + (s.tile ? 'pic-card' : 'plain') + '"></div></div></div></div>';
        const node = KL.ui.figure({ svg: s.f.svg, alt: s.f.alt || { vi: '', en: '' } });
        if (!(node instanceof Node)) { note(s.w.replace(/^\./, '') + ' (không dựng được hình)', '?', 0); continue; }
        view.querySelector(s.tile ? '.pic-card' : '.plain').appendChild(node);
        measure(view, s.w.replace(/^\./, ''));
      }
      const seen = {};
      for (const u of widgets) {
        const key = u.widget + JSON.stringify(u.props || {});
        if (seen[key]) continue; seen[key] = 1;
        KL.ui.destroyWidgets();
        view.innerHTML = '<div class="step-body"></div>';
        const wnode = KL.ui.figure({ widget: u.widget, props: u.props || {}, alt: u.alt || { vi: '', en: '' } }, { lessonId: id, grade });
        if (!(wnode instanceof Node)) { note('widget ' + u.widget + ' (không dựng được)', '?', 0); continue; }
        view.firstChild.appendChild(wnode);
        await wait(40);
        measure(view, 'widget ' + u.widget);
        const count = view.querySelectorAll('.widget button').length;
        for (let i = 0; i < count; i++) {
          const b = view.querySelectorAll('.widget button')[i];
          if (!b || b.disabled || !b.getClientRects().length) continue;
          b.click(); await wait(20);
          measure(view, 'widget ' + u.widget);
        }
      }
      KL.ui.destroyWidgets(); view.innerHTML = '';
      return out;
    }, { id, MIN });
    Object.entries(found).forEach(([k, px]) => bad.push(id + ' | ' + k + ' ' + px + 'px'));
    if (errors.length > nErr) errAt.push(id);
  }
  await browser.close();
  if (errors.length) console.error('page errors in ' + errAt.join(', ') + ': ' + errors.join(' | ').slice(0, 600));
  if (bad.length || errors.length) {
    if (!bad.length) process.exit(1);
    console.error(bad.length + ' labels under ' + MIN + ' px on a 390 px phone:\n  ' + (process.env.FIG_FONT_ALL ? bad : bad.slice(0, 60)).join('\n  ') + (bad.length > 60 && !process.env.FIG_FONT_ALL ? '\n  … (FIG_FONT_ALL=1 lists all)' : ''));
    process.exit(1);
  }
  console.log('fig-font: ' + ids.length + ' lessons (' + scope + '), every Vietnamese label in figures and widgets ≥ ' + MIN + ' px on a 390 px phone: OK');
})().catch((e) => { console.error(e); process.exit(1); });
