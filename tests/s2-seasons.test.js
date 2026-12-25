'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load, ROOT } = require('./helpers');

const id = 's2-seasons';
const { KL } = load({ lessons: [id] });
const model = KL.widgets[id + '/wardrobe'].model;
const lesson = KL.lessons[id];
const { hook, explore, why, practice, apply, review } = lesson.steps;
const checks = why.blocks.filter(block => block.type === 'check').map(block => block.question);
const questions = [...checks, ...practice.questions, ...apply.questions];
const byId = new Map(questions.map(question => [question.id, question]));

function attr(tag, name) {
  return tag?.match(new RegExp('\\s' + name + '\\s*=\\s*([\'"])(.*?)\\1'))?.[2];
}

function assertPictureChoices(options, label) {
  assert.ok(options.length >= 2 && options.length <= 3, label + ' has 2–3 options');
  for (const [i, option] of options.entries()) {
    const choice = `${label} option ${i + 1}`;
    assert.match(option.svg, /^<svg\b[^>]*viewBox="0 0 160 120"[\s\S]*<\/svg>$/, choice);
    for (const lang of ['vi', 'en']) assert.ok(option.alt?.[lang]?.trim(), `${choice} alt.${lang}`);
  }
}

function makeFakeDom() {
  function makeEl(tag) {
    const el = {
      tagName: String(tag).toUpperCase(),
      attrs: {},
      children: [],
      listeners: {},
      textContent: '',
      innerHTML: '',
      hidden: false,
      disabled: false,
      className: '',
      setAttribute(k, v) { el.attrs[k] = String(v); },
      getAttribute(k) { return k in el.attrs ? el.attrs[k] : null; },
      removeAttribute(k) { delete el.attrs[k]; },
      appendChild(child) { if (child) el.children.push(child); return child; },
      removeChild(child) { const i = el.children.indexOf(child); if (i >= 0) el.children.splice(i, 1); return child; },
      addEventListener(type, fn) { (el.listeners[type] = el.listeners[type] || []).push(fn); },
      click() { if (el.disabled) return; for (const fn of el.listeners.click || []) fn({ target: el, currentTarget: el }); }
    };
    Object.defineProperty(el, 'firstChild', { get() { return el.children[0] || { tagName: 'SVG', children: [] }; } });
    return el;
  }
  function findAll(root, pred, out = []) {
    if (pred(root)) out.push(root);
    for (const c of root.children || []) findAll(c, pred, out);
    return out;
  }
  const fakeDoc = {
    createElement(tag) { return makeEl(tag); },
    createElementNS(ns, tag) { return makeEl(tag); },
    createTextNode(t) { return { nodeType: 3, textContent: String(t), children: [] }; },
    head: makeEl('head'),
    getElementById() { return null; }
  };
  function attach(kl, vmCtx) {
    vmCtx.document = fakeDoc;
    kl.ui = {
      h(sel, attrs, children) {
        const parts = String(sel).split('.');
        const el = makeEl(parts[0] || 'div');
        if (parts.length > 1) el.setAttribute('class', parts.slice(1).join(' '));
        if (attrs && typeof attrs === 'object') {
          for (const [k, v] of Object.entries(attrs)) {
            if (k === 'text') el.textContent = String(v);
            else if (v !== undefined && v !== null) el.setAttribute(k, v);
          }
        }
        const list = Array.isArray(children) ? children : (children ? [children] : []);
        for (const ch of list) if (ch) el.appendChild(typeof ch === 'string' ? fakeDoc.createTextNode(ch) : ch);
        return el;
      },
      bi(x) {
        const sp = makeEl('span');
        sp.textContent = typeof x === 'string' ? x : (x && (x.vi || x.en) || '');
        return sp;
      },
      clear(el) { el.children = []; el.textContent = ''; return el; },
      addStyle() {}
    };
    kl.svg.create = function (w, h) {
      const s = makeEl('svg');
      s.setAttribute('viewBox', '0 0 ' + w + ' ' + h);
      return s;
    };
  }
  return { makeEl, findAll, attach };
}

function checkTextBounds(svg, label) {
  const vb = svg.match(/viewBox="([\d.-]+)\s+([\d.-]+)\s+([\d.-]+)\s+([\d.-]+)"/);
  assert.ok(vb, label + ' missing viewBox');
  const [, vx, vy, vw, vh] = vb.map(Number);
  const errors = [];
  const stack = [{ dx: 0, dy: 0 }];
  const tokens = svg.matchAll(/<(\/?)([a-zA-Z][\w:-]*)\b([^>]*)>|([^<]+)/g);
  let inText = null;
  for (const m of tokens) {
    if (m[4] !== undefined) {
      if (inText) inText.text += m[4];
      continue;
    }
    const closing = m[1] === '/';
    const tag = m[2].toLowerCase();
    const attrs = m[3] || '';
    const selfClose = attrs.trim().endsWith('/');
    if (tag === 'g') {
      if (closing) { if (stack.length > 1) stack.pop(); }
      else if (!selfClose) {
        const prev = stack[stack.length - 1];
        const tr = attrs.match(/\btransform="translate\(([\d.-]+)[,\s]+([\d.-]+)\)"/);
        stack.push({ dx: prev.dx + (tr ? Number(tr[1]) : 0), dy: prev.dy + (tr ? Number(tr[2]) : 0) });
      }
    } else if (tag === 'text') {
      if (!closing) {
        const cur = stack[stack.length - 1];
        const x = Number(attr(' ' + attrs, 'x') || 0) + cur.dx;
        const y = Number(attr(' ' + attrs, 'y') || 0) + cur.dy;
        const size = Number(attr(' ' + attrs, 'font-size') || 16);
        const anchor = attr(' ' + attrs, 'text-anchor') || 'start';
        inText = { x, y, size, anchor, text: '' };
      } else if (inText) {
        const t = inText.text.trim();
        if (t) {
          if (vw === 400 && inText.size < 18) errors.push(`${label}: font-size ${inText.size} < 18 for "${t}"`);
          const w = t.length * 0.55 * inText.size;
          let left = inText.x, right = inText.x + w;
          if (inText.anchor === 'middle') { left = inText.x - w / 2; right = inText.x + w / 2; }
          else if (inText.anchor === 'end') { left = inText.x - w; right = inText.x; }
          const top = inText.y - inText.size * 0.85;
          const bottom = inText.y + inText.size * 0.25;
          if (left < vx + 2 || right > vx + vw - 2) errors.push(`${label}: "${t}" x [${left.toFixed(1)}, ${right.toFixed(1)}] outside [${vx + 2}, ${vx + vw - 2}]`);
          if (top < vy + 2 || bottom > vy + vh - 2) errors.push(`${label}: "${t}" y [${top.toFixed(1)}, ${bottom.toFixed(1)}] outside [${vy + 2}, ${vy + vh - 2}]`);
        }
        inText = null;
      }
    }
  }
  return errors;
}

test('version is bumped to 3', () => {
  assert.equal(lesson.version, 3);
});

test('the lesson passes the schema validator', () => {
  assert.deepEqual(Array.from(KL.validate.lesson(lesson)), []);
});

test('the North has four seasons and the South two', () => {
  assert.deepEqual(Array.from(model.seasonsOf('north')), ['spring', 'summer', 'autumn', 'winter']);
  assert.deepEqual(Array.from(model.seasonsOf('south')), ['rainy', 'dry']);
  assert.deepEqual(Array.from(model.seasonsOf('moon')), []);
});

test('each season has its weather; a season of the other region has none', () => {
  assert.equal(model.weatherOf('north', 'winter'), 'cold');
  assert.equal(model.weatherOf('north', 'summer'), 'hot');
  assert.equal(model.weatherOf('south', 'rainy'), 'rain');
  assert.equal(model.weatherOf('south', 'dry'), 'sunny');
  assert.equal(model.weatherOf('south', 'winter'), null);
  assert.equal(model.fits('south', 'winter', 'coat'), false);
});

test('the three explore combinations fit and tick their task', () => {
  for (const [task, region, season, clothes] of [['winter', 'north', 'winter', 'coat'], ['rainy', 'south', 'rainy', 'raincoat'], ['summer', 'north', 'summer', 'tshirt']]) {
    assert.ok(model.fits(region, season, clothes), task);
    assert.equal(model.taskFor(region, season, clothes), task);
  }
  assert.deepEqual(Array.from(explore.tasks, t => t.id).sort(), Object.keys(model.TASKS).sort());
  assert.ok(explore.tasks.every(t => t.auto === true));
});

test('wrong clothes are rejected and tick nothing', () => {
  for (const [region, season, clothes] of [
    ['north', 'winter', 'tshirt'], ['north', 'winter', 'raincoat'],
    ['south', 'rainy', 'coat'], ['south', 'rainy', 'tshirt'],
    ['north', 'summer', 'coat'], ['north', 'summer', 'raincoat'],
    ['south', 'dry', 'coat'], ['south', 'dry', 'raincoat']
  ]) {
    assert.equal(model.fits(region, season, clothes), false, `${region} ${season} ${clothes}`);
    assert.equal(model.taskFor(region, season, clothes), null);
  }
});

test('spring and autumn accept a T-shirt or a coat, never the raincoat (documented choice)', () => {
  for (const season of ['spring', 'autumn']) {
    assert.deepEqual(Array.from(model.fitting('north', season)).sort(), ['coat', 'tshirt']);
    assert.equal(model.fits('north', season, 'raincoat'), false);
  }
  assert.deepEqual(Array.from(model.fitting('south', 'dry')), ['tshirt']);
});

test('every combination has a spoken praise or hint in both languages', () => {
  for (const region of model.REGIONS) for (const season of model.seasonsOf(region)) {
    const w = model.weatherSay(region, season);
    assert.ok(w && w.vi && w.en, `${region} ${season} weather`);
    for (const clothes of model.CLOTHES) {
      const m = model.message(region, season, clothes);
      assert.ok(m && m.vi && m.en, `${region} ${season} ${clothes}`);
    }
  }
});

test('widget DOM interaction completes tasks only after picking matching region, season and clothes', () => {
  const dom = makeFakeDom();
  const { KL: kl2, ctx: vmCtx } = load({ lessons: [id] });
  dom.attach(kl2, vmCtx);
  const host = dom.makeEl('div');
  const done = [];
  kl2.widgets[id + '/wardrobe'](host, { done: t => { if (!done.includes(t)) done.push(t); } });
  assert.deepEqual(done, [], 'no task done before clicking');

  const byAttr = (k, v) => dom.findAll(host, e => e.getAttribute && e.getAttribute(k) === v)[0];

  // Winter in North: wrong clothes first, then coat
  byAttr('data-season', 'winter').click();
  byAttr('data-clothes', 'tshirt').click();
  assert.deepEqual(done, []);
  byAttr('data-clothes', 'coat').click();
  assert.deepEqual(done, ['winter']);

  // Rainy in South: wrong clothes first, then raincoat
  byAttr('data-region', 'south').click();
  byAttr('data-season', 'rainy').click();
  byAttr('data-clothes', 'coat').click();
  assert.deepEqual(done, ['winter']);
  byAttr('data-clothes', 'raincoat').click();
  assert.deepEqual(done, ['winter', 'rainy']);

  // Summer in North: tshirt
  byAttr('data-region', 'north').click();
  byAttr('data-season', 'summer').click();
  byAttr('data-clothes', 'tshirt').click();
  assert.deepEqual(done, ['winter', 'rainy', 'summer']);
});

test('the scene never shows snow; it changes with the season', () => {
  const scenes = new Set();
  for (const region of model.REGIONS) for (const season of model.seasonsOf(region)) {
    const svg = KL.widgets[id + '/wardrobe'].art.scene(region, season, 'none', 'ok');
    assert.doesNotMatch(svg, /#38bdf8"\/>/, 'no snowflake centre in a scene');
    scenes.add(svg);
  }
  assert.equal(scenes.size, 6);
});

test('the hook answer is "regions differ"', () => {
  assert.equal(hook.options[hook.answer].text.vi, 'Không, mỗi miền khác nhau');
  assertPictureChoices(hook.options, 'hook');
});

test('every question has 2–3 picture options with alt and exactly one right answer', () => {
  for (const question of questions) {
    assert.equal(question.type, 'mcq', question.id);
    assertPictureChoices(question.options, question.id);
    assert.equal(question.options.filter(o => o.correct).length, 1, question.id);
  }
});

for (const [questionId, answer] of [
  ['w-south', 'Mùa mưa và mùa khô'], ['w-winter', 'Lạnh, có gió rét'], ['p-four', 'Xuân, hạ, thu, đông'], ['p-snow', 'Minh nói sai'],
  ['p-thin', 'Con bị lạnh, dễ ốm'], ['p-summer', 'Đi bơi cùng bố mẹ'], ['a-rain', 'Áo mưa hoặc ô'], ['a-winter', 'Áo khoác ấm và mũ']
]) {
  test(`${questionId}: the right answer is "${answer}"`, () => {
    assert.deepEqual(Array.from(byId.get(questionId).options.filter(o => o.correct), o => o.text.vi), [answer]);
  });
}

test('the right answer is not always in the same place', () => {
  const places = new Set(questions.map(q => q.options.findIndex(o => o.correct)));
  assert.ok(places.size >= 2);
});

test('find-error marks are neutral grey, never red or green', () => {
  for (const o of byId.get('p-snow').options) {
    assert.doesNotMatch(o.svg, /#dc2626|#ef4444|#16a34a|#15803d|#22c55e"[^>]*stroke-width="8"/i);
    assert.match(o.svg, /stroke="#475569" stroke-width="8"/);
  }
});

test('lesson shape for grade 2: 3–6 why blocks, 4 practice (find-error + what-if), 2 apply, 5 cards', () => {
  assert.ok(why.blocks.length >= 3 && why.blocks.length <= 6);
  assert.ok(why.blocks.some(b => b.type === 'chain'));
  assert.ok(why.blocks.some(b => b.type === 'callout' && b.kind === 'myth' && /giống nhau/.test(b.text.vi)));
  assert.equal(practice.questions.length, 4);
  const kinds = practice.questions.map(q => q.kind);
  assert.ok(kinds.includes('find-error') && kinds.includes('what-if'));
  assert.equal(apply.questions.length, 2);
  assert.equal(review.cards.length, 5);
});

test('snow is never denied outright: "hầu như không", never "không bao giờ"', () => {
  const text = JSON.stringify(lesson);
  assert.doesNotMatch(text, /không bao giờ có tuyết|(?<!almost )never snows/i);
  assert.match(text, /hầu như không có tuyết/);
});

test('no month names: the lesson does not say which months each season covers', () => {
  const text = JSON.stringify(lesson);
  assert.doesNotMatch(text, /tháng \d|tháng (một|hai|ba|tư|năm|sáu|bảy|tám|chín|mười)|January|February|March|April|June|July|August|September|October|November|December/i);
});

test('English text has no Vietnamese diacritics', () => {
  const vietnamese = /[ăâđêôơưàảãáạằẳẵắặầẩẫấậèẻẽéẹềểễếệìỉĩíịòỏõóọồổỗốộờởỡớợùủũúụừửữứựỳỷỹýỵ]/i;
  (function walk(v, trail) {
    if (!v || typeof v !== 'object') return;
    if (typeof v.en === 'string') assert.doesNotMatch(v.en.normalize(), vietnamese, trail);
    for (const [k, c] of Object.entries(v)) walk(c, trail + '.' + k);
  })(lesson, 'lesson');
});

test('the textbook reference is marked pending', () => {
  assert.match(KL.nodes[id].ref.vi, /chờ đối chiếu SGK/);
  const source = fs.readFileSync(path.join(ROOT, 'lessons', id, 'lesson.js'), 'utf8');
  assert.match(source, /CHỜ ĐỐI CHIẾU SGK/);
});

test('the widget completes every explore task and marks its buttons for taps', () => {
  const source = fs.readFileSync(path.join(ROOT, 'lessons', id, 'widgets.js'), 'utf8');
  assert.match(source, /ctx\.done\(task\)/);
  for (const role of ['region', 'season', 'clothes', 'ws-scene', 'ws-msg']) assert.match(source, new RegExp(`'data-role'[,:] ?'${role}'|'data-role', '${role}'`), role);
  assert.match(source, /min-height:56px/);
});

test('rule 91: all SVG labels stay inside all 4 edges and font size >= 18 (self-test catches overflow)', () => {
  const bad = '<svg viewBox="0 0 400 200"><text x="390" y="100" text-anchor="middle" font-size="26">Chữ tràn mép phải</text></svg>';
  assert.ok(checkTextBounds(bad, 'self-test').length > 0, 'overflow self-test must fail');

  const allErrors = [];
  (function walk(v, trail) {
    if (!v || typeof v !== 'object') return;
    if (typeof v.svg === 'string' && v.svg.includes('<svg')) allErrors.push(...checkTextBounds(v.svg, trail));
    for (const [k, c] of Object.entries(v)) if (k !== 'svg') walk(c, trail + '.' + k);
  })(lesson, 'lesson');
  assert.deepEqual(allErrors, []);
});
