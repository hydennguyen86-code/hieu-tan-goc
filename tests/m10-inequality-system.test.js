'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'm10-inequality-system';
const H = require('./lesson-rules')(ID);

const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const PLACES = {"m10ls-c1":1,"m10ls-c2":2,"m10ls-p1":0,"m10ls-p2":2,"m10ls-p3":1,"m10ls-p6":0,"m10ls-a1":1,"m10ls-a2":2};
const chain = S.why.blocks.filter((b) => b.type === 'chain').flatMap((b) => b.items);
const plainCopy = (x) => JSON.parse(JSON.stringify(x));
const model = () => H.mount().model;
const words = (o) => JSON.stringify(o, (k, v) => (k === 'svg' ? undefined : v));
const nums = (s, re) => Array.from(s.matchAll(re), (m) => Number(m[1].replace(/ /g, '').replace(',', '.')));

test(ID + ': shared schema', () => {
  const KL = load({ lessons: [ID] }).KL;
  assert.deepEqual(plainCopy(KL.validate.lesson(KL.lessons[ID])), []);
});
test(ID + ': version 1, valid, question ids and kinds, right options spread, short lines', () => {
  assert.equal(lesson.version, 1);

  assert.deepEqual(Object.keys(Q), ['c1', 'c2', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a1', 'a2', 'a3'].map((k) => 'm10ls-' + k));

  H.checkQuestions(lesson,PLACES);
  H.checkBalance(lesson);
  assert.equal(S.review.cards.length,5);
  assert.deepEqual(Array.from(lesson.videos).map(v => v.lang),['vi','en']);
  assert.equal(S.explore.tasks.length,2);
  assert.ok(S.why.blocks.filter(b=>b.kind==='myth').length>=2);
  for(const lang of ['vi','en']) {
    for(const item of chain) assert.ok(H.wordCount(item.text[lang])<=22,item.text[lang]);
    for(const b of S.why.blocks.filter(b=>b.type==='callout')) assert.ok(b.text[lang].length<=140,b.text[lang]);
    for(const q of Object.values(Q)) assert.ok(H.wordCount(q.prompt[lang])<=(q.id.includes('-c')?35:40),q.prompt[lang]);
    for(const item of S.summary.keyPoints) assert.ok(H.wordCount(item.text[lang])<=14,item.text[lang]);
  }
  const src=fs.readFileSync(path.join(__dirname,'..','js','skill-map.js'),'utf8');
  for(const ids of ['c1 p1 p2 p3 a1','c2 p4 p5 p6 a2 a3']) assert.ok(src.includes(ids.split(' ').map(x=>'m10ls-'+x).join(' ')));
});
const get = k=>Q['m10ls-'+k], data=k=>H.numbersIn(get(k).prompt.vi);
const pairs = k=>get(k).options.map(o=>H.numbersIn(o.text.vi));
const coords = s=>s.split(' ').map(t=>{const [x,y]=t.split(',').map(Number);return [(x-124)/24,(192-y)/24]});
test('Intersection, nonnegativity, feasibility and vertex values from the prompts',()=>{
  const [limit,a,min]=data('c1');
  assert.deepEqual(pairs('c1').map(([x,y])=>x+y<=limit&&a*x+y>=min),[false,true,false]);
  const scores=k=>{
    const n=data(k), [a,b]=n.slice(-2);
    return [0,2,4].map(i=>a*n[i]+b*n[i+1]);
  };
  assert.equal(Math.max(...scores('c2')),H.numbersIn(H.right(get('c2'),'vi'))[0]);
  const [,,coefX,coefY,rhs,cap]=data('p1');
  assert.equal(coefX,coefY);
  const sum=rhs/coefX;
  assert.ok(sum>cap);
  const svg=get('p1').figure.svg;
  assert.ok(svg.includes('cx="'+(124+sum*24)+'" cy="192"'));
  const region=coords(svg.match(/class="region" points="([^"]+)/)[1]);
  assert.ok(region.every(([x,y])=>x>=0&&y>=0&&x+y<=sum&&x<=cap));
  assert.equal(region.length,4);
  const [land,neg,positive]=data('p2');
  assert.match(get('p2').prompt.vi,/−2/);
  assert.ok(-neg<0&&positive-neg<=land);
  const [upper,old,low]=data('p3');
  assert.ok(old<=upper&&upper<low);
  assert.equal(Math.min(...scores('p4')),get('p4').answer);
  assert.deepEqual(scores('p4').filter(n=>n!==get('p4').answer),get('p4').commonErrors.map(e=>e.value));
  const [o,A,B]=scores('p6');
  assert.ok(A===B&&A>o);
  assert.ok(get('p6').explain.vi.includes('= '+A));
  const [u,v,w,z,h,t]=data('a1');
  assert.deepEqual(pairs('a1').map(([x,y])=>u*x+w*y<=h&&v*x+z*y<=t),[false,true,false]);
  const [,total,xMax,r,s]=data('a2');
  const corners=[[0,0],[0,total],[xMax,0],[xMax,total-xMax]];
  const profits=corners.map(([x,y])=>r*x+s*y);
  assert.deepEqual(H.numbersIn(H.right(get('a2'),'vi')),corners[profits.indexOf(Math.max(...profits))]);
  assert.deepEqual(H.numbersIn(get('a2').explain.vi).slice(-4),profits);
  const [rice,beans,lo,hi,x0,y0]=data('a3');
  const costs=[[x0,lo],[x0,hi],[hi-y0,y0],[lo-y0,y0]].map(([x,y])=>rice*x+beans*y);
  assert.deepEqual(H.numbersIn(get('a3').model.vi).slice(-4),costs);
  assert.deepEqual(H.numbersIn(get('a3').model.vi).slice(0,3),[lo-y0,y0,Math.min(...costs)]);
});
test('The last supporting line, the missed polygon and the whole optimal edge',()=>{
  assert.equal((S.hook.figure.svg.match(/class="plot"/g)||[]).length,5);
  for(const [i,a,b,k] of [[3,2,1,4],[5,2,1,8],[6,2,1,9],[7,1,1,5],[8,2,1,0]]){
    const pic=chain[i].svg, points=coords(pic.match(/class="level" points="([^"]+)/)[1]);
    assert.equal(points.length,2);
    points.forEach(([x,y])=>assert.ok(Math.abs(a*x+b*y-k)<1e-8));
    const poly=coords(pic.match(/class="region" points="([^"]+)/)[1]);
    assert.deepEqual(poly.map(p=>p.join()).sort(),['0,0','0,5','3,0','3,2']);
    const values=poly.map(([x,y])=>a*x+b*y);
    if(i===6) assert.ok(Math.max(...values)<k);
    if(i===5||i===7) assert.equal(values.filter(n=>n===k).length,i===5?1:2);
  }
});
test('Widget: all inequalities and objective values from the displayed data',()=>{
  const w=H.mount();
  for(const [g,game] of w.model.GAMES.entries()){
    press(w,'mode',g);
    assert.equal(game.cases.length,6);
    game.cases.forEach((c,i)=>{
      press(w,'case',i);
      const [n,k,a,b]=H.numbersIn(c.ask.vi);
      const opts=plainCopy(c.opts).map(o=>H.numbersIn(o.vi));
      const feasible=opts.map(([x,y])=>x>=0&&y>=0&&x<=k&&x+y<=n);
      assert.equal(feasible.filter(Boolean).length,g?3:1);
      const values=opts.map(([x,y])=>a*x+b*y);
      const best=g?values.indexOf(Math.max(...values)):feasible.indexOf(true);
      assert.equal(c.answer,best);
      if(g) assert.equal(values.filter(v=>v===values[best]).length,1);
      assert.doesNotMatch(w.svg(),/class="level"/);
      press(w,'pick',best);
      const poly=coords(w.svg().match(/class="region" points="([^"]+)/)[1]);
      assert.deepEqual(poly.map(p=>p.join()).sort(),[[0,0],[k,0],[k,n-k],[0,n]].map(p=>p.join()).sort());
      if(g) coords(w.svg().match(/class="level" points="([^"]+)/)[1]).forEach(([x,y])=>assert.ok(Math.abs(a*x+b*y-values[best])<1e-8));
    });
  }
});
test(ID + ': wrong-option feedback does not print the right option', () => {
  Object.values(Q).filter((q) => q.options).forEach((q) => ['vi', 'en'].forEach((l) => q.options.forEach((o) => {
    if (!o.correct) assert.ok(!H.plain(o.feedback[l]).includes(H.plain(H.right(q, l))), q.id + ' ' + o.feedback[l]);
    else assert.doesNotMatch(o.feedback[l], /^(Đúng|Right)[.!,]/);
  })));
});

/* ===== Pictures ===== */
test(ID + ': rule 91 on every figure', () => {
  H.rule91Negatives();
  const figs = H.allSvgs(lesson); assert.ok(figs.length >= 10);
  const bad = []; figs.forEach(([where, svg]) => { try { H.checkRule91Svg(svg, where); } catch (e) { bad.push(e.message); } }); assert.deepEqual(bad, []);
  assert.ok(Object.values(Q).some((q) => q.kind === 'connect' && q.figure && q.figure.svg.includes('<svg')), 'a connect question with a figure');
});

/* ===== Widget ===== */
const TASKS = ['m10ls-t1', 'm10ls-t2'];
const find = (w, role, v) => w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0];
const press = (w, role, v) => { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); };
const guess = (w, c, p) => { press(w, 'case', c); press(w, 'pick', p); };
const answers = (g) => plainCopy(model().GAMES[g].cases.map((c) => c.answer));
function states() {
  const w = H.mount(), out = [], snap = () => { H.checkRule91Svg(w.svg(), 'widget'); out.push({ vi: w.says('vi') + ' · ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' · ' + H.svgWords(w.svg(), 'en') }); };
  [0, 1].forEach((g) => { press(w, 'mode', g); answers(g).forEach((a, c) => { press(w, 'case', c); snap(); press(w, 'pick', a); snap(); }); });
  return out;
}

test(ID + ': the result is drawn and said only after the guess', () => {
  const w = H.mount(), M = plainCopy(w.model); assert.deepEqual(w.calls, []);
  M.GAMES.forEach((g, gi) => { press(w, 'mode', gi); g.cases.forEach((c, i) => {
    press(w, 'case', i); assert.ok(!w.says('vi').includes(c.why.vi) && !w.says('en').includes(c.why.en)); assert.doesNotMatch(w.svg(), /class="(found|best|turn)"/);
  }); });
  assert.deepEqual(w.calls, [], 'opening cases does nothing');
  M.GAMES.forEach((g, gi) => { press(w, 'mode', gi); g.cases.forEach((c, i) => { guess(w, i, c.answer); assert.ok(w.says('vi').includes(c.why.vi)); assert.match(w.svg(), /class="found"/); }); });
});

test(ID + ': the tasks are done exactly as their texts say; a second guess does not count', () => {
  const w = H.mount();
  S.explore.tasks.slice(0, 2).forEach((t, i) => { assert.match(t.text.vi, /ngay lần đầu ở 4 câu/); assert.ok(t.text.vi.includes(w.model.GAMES[i].name.vi) && t.text.en.includes(w.model.GAMES[i].name.en)); });
  [0, 1].forEach((g) => {
    press(w, 'mode', g); const a = answers(g);
    guess(w, 0, a[0]); press(w, 'pick', a[0]); guess(w, 0, a[0]); guess(w, 1, a[1]); guess(w, 2, a[2]);
    assert.ok(!w.calls.includes(TASKS[g])); guess(w, 3, a[3]); assert.ok(w.calls.includes(TASKS[g]));
  });
  assert.deepEqual(Array.from(new Set(w.calls)), TASKS);
});

test(ID + ': a wrong first guess locks the case; all wrong finishes nothing and is never stuck', () => {
  [0, 1].forEach((g) => {
    let w = H.mount(); const a = answers(g); press(w, 'mode', g);
    guess(w, 0, (a[0] + 1) % 3); press(w, 'pick', a[0]); assert.match(w.says('vi'), /đã hiện kết quả/);
    guess(w, 0, a[0]); assert.equal(find(w, 'case', 0).getAttribute('data-mark'), 'lock');
    guess(w, 1, a[1]); assert.match(w.says('vi'), /đã mở lại/); guess(w, 2, a[2]); guess(w, 3, a[3]); assert.deepEqual(w.calls, []); guess(w, 0, a[0]); assert.deepEqual(w.calls, [TASKS[g]]);
    w = H.mount(); press(w, 'mode', g); a.forEach((x, c) => guess(w, c, (x + 1) % 3));
    assert.match(w.says('vi'), /đã mở lại, con bấm/); assert.deepEqual(w.calls, []);
    [5, 0, 1, 2].forEach((c) => guess(w, c, a[c])); assert.deepEqual(w.calls, [TASKS[g]]);
  });
});

test(ID + ': blind pressing does not finish a task', () => {
  const orders = [[0, 1, 2, 3, 4, 5], [5, 4, 3, 2, 1, 0]];
  orders.forEach((cases) => [[0, 0, 0], [1, 1, 1], [2, 2, 2], [0, 1, 2], [2, 1, 0]].forEach((beat) => {
    const w = H.mount();
    [0, 1].forEach((g) => { press(w, 'mode', g); cases.forEach((c, i) => guess(w, c, beat[i % 3])); });
    assert.deepEqual(w.calls, [], cases + ' / ' + beat);
  }));
  [[0, 1, 2], [2, 1, 0]].forEach((picks) => orders.forEach((cases) => {
    const w = H.mount(); [0, 1].forEach((g) => { press(w, 'mode', g); cases.forEach((c) => { press(w, 'case', c); picks.forEach((p) => press(w, 'pick', p)); }); });
    assert.deepEqual(w.calls, [], 'every button once');
  }));
});

test(ID + ': buttons are made once; negative: a widget that never locks is caught', () => {
  const w = H.mount(), before = w.buttons(); guess(w, 0, 0); press(w, 'mode', 1); guess(w, 1, 1);
  const now = w.buttons(); assert.equal(now.length, before.length); now.forEach((b, i) => assert.equal(b, before[i]));
  const x = H.mount((s) => s.replace('lock[id] = true;', '')); guess(x, 0, (answers(0)[0] + 1) % 3); press(x, 'case', 0); assert.notEqual(find(x, 'case', 0).getAttribute('data-mark'), 'lock');
});

test(ID + ': no answer is shown before its question', () => {
  H.checkSeenBefore(lesson, states(), 'm10ls-p2');
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length)); };
  [0, 1].forEach((g) => assert.ok(most(answers(g), 3) < model().NEED, answers(g).join(''))); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});


test(ID + ': driver completes both tasks on the mounted controls', async () => {
  const w = H.mount();
  const drivers = require('./e2e/drivers-10-' + ID);
  await drivers[ID]({
    locator(selector) {
      const [,role,v] = selector.match(/data-role="(\w+)".*data-value="(\d+)"/);
      return { click: () => press(w, role, Number(v)) };
    },
    waitForFunction(fn, task) { assert.ok(w.calls.includes(task)); }
  });
  assert.deepEqual(w.calls, TASKS);
});
