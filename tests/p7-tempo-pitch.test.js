'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const dir = fs.existsSync(path.join(__dirname, 'lesson.js'))
  ? __dirname
  : path.join(__dirname, '..', 'lessons', 'p7-tempo-pitch');
const lessonSrc = fs.readFileSync(path.join(dir, 'lesson.js'), 'utf8');
const widgetSrc = fs.readFileSync(path.join(dir, 'widgets.js'), 'utf8');

function makeMiniDom() {
  function El(tag) {
    this.tagName = String(tag).toUpperCase();
    this.className = '';
    this.attrs = {};
    this.style = {};
    this.hidden = false;
    this.children = [];
    this.listeners = {};
    this._text = '';
    this._html = '';
  }
  El.prototype = {
    get textContent() {
      if (this.children.length) return this.children.map((c) => c.textContent).join('');
      return this._text;
    },
    set textContent(v) { this._text = String(v); this.children = []; },
    get innerHTML() { return this._html; },
    set innerHTML(v) { this._html = String(v); },
    setAttribute(k, v) { this.attrs[k] = String(v); },
    getAttribute(k) { return this.attrs[k] ?? null; },
    appendChild(c) { this.children.push(c); return c; },
    addEventListener(ev, fn) { (this.listeners[ev] = this.listeners[ev] || []).push(fn); },
    click() { (this.listeners.click || []).forEach((fn) => fn({ target: this, currentTarget: this })); },
    findAll(pred, out = []) {
      if (pred(this)) out.push(this);
      for (const c of this.children) if (c && c.findAll) c.findAll(pred, out);
      return out;
    }
  };
  const doc = {
    createElement(tag) { return new El(tag); },
    createElementNS(_ns, tag) { return new El(tag); },
    createTextNode(t) { const n = new El('#text'); n._text = String(t); return n; }
  };
  const host = new El('div');
  host.ownerDocument = doc;
  return { doc, host };
}

test('p7-tempo-pitch: BPM/Hz math, counterexamples, two timescales (s & ms), single-variable gating, silent fallback', () => {
  const registered = {};
  const widgets = {};
  const KL = {
    i18n: {
      node(bi) {
        return { textContent: bi.vi, bi };
      }
    },
    svg: {
      t(x, y, vi, en, opts = {}) {
        return `<text x="${x}" y="${y}" font-size="${opts.size || 21}" text-anchor="${opts.anchor || 'start'}">${vi}</text>`;
      }
    },
    registerLesson(l) { registered[l.id] = l; },
    registerWidget(id, fn) { widgets[id] = fn; },
    models: {}
  };
  const ctx = { window: { KL }, KL, Math, Number, String, Array, Object, Boolean, encodeURIComponent, setInterval, clearInterval };
  vm.runInNewContext(lessonSrc, ctx);
  vm.runInNewContext(widgetSrc, ctx);

  const lesson = registered['p7-tempo-pitch'];
  assert.ok(lesson, 'Lesson registered');
  assert.equal(lesson.grade, 7);
  assert.equal(lesson.steps.hook.answer, 1, 'Hook answer at index 1');

  const { BASELINE, computeMetrics } = KL.models['p7-tempo-pitch/tempo-pitch-lab'];
  assert.equal(BASELINE.bpm, 90);
  assert.equal(BASELINE.hz, 300);

  // Verify two-timescale math
  const base = computeMetrics(90, 300);
  assert.equal(base.beatsPerSec, 1.5);
  assert.equal(base.beatsIn2s, 3);
  assert.equal(base.cyclesIn10ms, 3);

  const fastSamePitch = computeMetrics(120, 300);
  assert.equal(fastSamePitch.beatsPerSec, 2);
  assert.equal(fastSamePitch.beatsIn2s, 4);
  assert.equal(fastSamePitch.cyclesIn10ms, 3, 'Changing BPM does not change cycles in 10 ms');

  const sameTempoHighPitch = computeMetrics(90, 500);
  assert.equal(sameTempoHighPitch.beatsIn2s, 3, 'Changing Hz does not change beats in 2 s');
  assert.equal(sameTempoHighPitch.cyclesIn10ms, 5);

  // Verify counterexample p7tp-p5: 120 BPM can have lower or equal Hz than 60 BPM
  const clipXLow = computeMetrics(120, 150);
  const clipYHigh = computeMetrics(60, 600);
  const clipXEq = computeMetrics(120, 300);
  const clipYEq = computeMetrics(60, 300);
  assert.ok(clipXLow.bpm > clipYHigh.bpm && clipXLow.hz < clipYHigh.hz);
  assert.ok(clipXEq.bpm > clipYEq.bpm && clipXEq.hz === clipYEq.hz);

  // Verify practice numeric answers
  assert.equal((96 / 60) * 15, 24);
  // p6 (copy of p7-sound) was removed
  assert.equal(lesson.steps.practice.questions.length, 5);
  assert.ok(!lesson.steps.practice.questions.some((q) => q.id === 'p7tp-p6'), 'p6 removed');
  // Replaced distractors must stay wrong
  const hookWrong = lesson.steps.hook.options[3];
  assert.equal(hookWrong.correct, false);
  assert.ok(/Bổng hơn một chút/.test(hookWrong.text.vi));
  const p3Wrong = lesson.steps.practice.questions[2].options[3];
  assert.equal(p3Wrong.correct, false);
  assert.ok(/Huy đúng/.test(p3Wrong.text.vi));
  // Lan's graph: 600 Hz shows twice the cycles of the 300 Hz baseline in 10 ms, same beats in 2 s
  const lan = computeMetrics(90, 600);
  assert.equal(lan.cyclesIn10ms, 2 * base.cyclesIn10ms);
  assert.equal(lan.beatsIn2s, base.beatsIn2s);

  // DOM 4-stage widget test (only ctx.done, Rule 81; silent fallback with no AudioContext)
  const { host } = makeMiniDom();
  const doneIds = [];
  widgets['p7-tempo-pitch/tempo-pitch-lab'](host, { done(id) { doneIds.push(id); } });

  const stages = host.findAll((el) => el.className && el.className.includes('kl-stage '));
  assert.equal(stages.length, 4);
  const [s1, s2, s3, s4] = stages;

  assert.equal(s1.hidden, false);
  assert.equal(s2.hidden, true);
  assert.equal(s3.hidden, true);
  assert.equal(s4.hidden, true);

  // Premature clicks blocked
  s2.findAll((e) => e.tagName === 'BUTTON').forEach((b) => b.click());
  s3.findAll((e) => e.tagName === 'BUTTON').forEach((b) => b.click());
  s4.findAll((e) => e.tagName === 'BUTTON').forEach((b) => b.click());
  assert.deepEqual(doneIds, []);

  // Stage 1: accept any prediction (even wrong one index 0) without premature grading
  s1.findAll((e) => e.tagName === 'BUTTON')[0].click();
  assert.deepEqual(doneIds, ['predict']);
  assert.equal(s2.hidden, false);
  assert.equal(s3.hidden, true);

  // Stage 2: check explicit timescale axis labels t (s) and t (ms) on SVG
  const svg = s2.findAll((e) => e.tagName === 'SVG')[0];
  assert.ok(svg.innerHTML.includes('t (s)'), 'SVG must label beat axis t (s)');
  assert.ok(svg.innerHTML.includes('t (ms)'), 'SVG must label wave axis t (ms)');

  const s2Btns = s2.findAll((e) => e.tagName === 'BUTTON');
  const b120 = s2Btns.find((b) => b.textContent === '120 BPM');
  const b500 = s2Btns.find((b) => b.textContent === '500 Hz');
  const bReset = s2Btns.find((b) => b.textContent.includes('Về mẫu gốc'));
  const bPlay = s2Btns.find((b) => b.textContent.includes('Nghe mẫu đang thử'));
  const bStop = s2Btns.find((b) => b.textContent.includes('Dừng tiếng'));

  // Trial 1: BPM only (120 BPM, 300 Hz)
  b120.click();
  assert.equal(s3.hidden, true, 'Needs both BPM-only and Hz-only trials');

  // If user changes Hz while BPM is still 120 (confounded!), Stage 3 must NOT unlock
  b500.click();
  assert.equal(s3.hidden, true, 'Confounded change (both BPM & Hz changed) must not unlock Stage 3');

  // Play & Stop in silent environment must not throw
  bPlay.click();
  bStop.click();

  // Reset to baseline, then Trial 2: Hz only (90 BPM, 500 Hz) -> unlocks Stage 3!
  bReset.click();
  b500.click();
  assert.deepEqual(doneIds, ['predict', 'try']);
  assert.equal(s3.hidden, false);
  assert.equal(s4.hidden, true);

  // Stage 3: correct explanation unlocks Stage 4
  const s3Btns = s3.findAll((e) => e.tagName === 'BUTTON');
  s3Btns[0].click();
  assert.equal(s4.hidden, true);
  s3Btns[1].click();
  assert.deepEqual(doneIds, ['predict', 'try', 'explain']);
  assert.equal(s4.hidden, false);

  // Stage 4: graph-reading — Lan's ms-scale wave has twice the cycles -> she raised Hz to 600 Hz
  const lanSvg = s4.findAll((e) => e.tagName === 'SVG')[0];
  assert.ok(lanSvg && lanSvg.innerHTML.includes('10 ms'), 'Stage 4 shows the ms-scale graph');
  assert.ok(/Lan đã đổi gì/.test(s4.textContent), 'Stage 4 asks what Lan changed');
  const s4Btns = s4.findAll((e) => e.tagName === 'BUTTON');
  assert.equal(s4Btns.length, 3);
  s4Btns[0].click();
  assert.deepEqual(doneIds, ['predict', 'try', 'explain'], 'Wrong option must not finish');
  const right = s4Btns.find((b) => b.textContent === 'Đổi Hz lên 600 Hz');
  assert.ok(right, 'Correct option is a button');
  right.click();
  assert.deepEqual(doneIds, ['predict', 'try', 'explain', 'solve']);
});
