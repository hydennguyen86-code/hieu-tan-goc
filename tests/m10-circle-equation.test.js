'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'm10-circle-equation';
const H = require('./lesson-rules')(ID);

const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const chain = S.why.blocks.filter((b) => b.type === 'chain').flatMap((b) => b.items);
const plainCopy = (x) => JSON.parse(JSON.stringify(x));
test(ID + ': version 1, valid, question ids and kinds, right options spread, short lines', () => {
  assert.equal(lesson.version, 1);
  const KL = load({ lessons: [ID] }).KL;
  assert.deepEqual(plainCopy(KL.validate.lesson(KL.lessons[ID])), []);
  assert.deepEqual(Object.keys(Q), ['c1', 'c2', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a1', 'a2', 'a3'].map((k) => 'm10ce-' + k));
  H.checkQuestions(lesson, PLACES);
  H.checkBalance(lesson);
  assert.deepEqual(lesson.videos.map(v=>v.lang).sort(),['en','vi']);
  assert.equal(S.review.cards.length,5);
  assert.equal(S.why.blocks.filter(b=>b.kind==='myth').length,2);
  for(const l of ['vi','en']){
    chain.forEach(it=>assert.ok(H.wordCount(it.text[l])<=22,it.text[l]));
    S.why.blocks.filter(b=>b.type==='callout').forEach(b=>assert.ok(b.text[l].length<=140,b.text[l]));
    Object.values(Q).forEach(x=>assert.ok(H.wordCount(x.prompt[l])<=(x.id.includes('-c')?35:40),x.prompt[l]));
    Q['m10ce-a3'].points.forEach(p=>assert.ok(p[l].length<=90));
    assert.ok(Q['m10ce-a3'].model[l].length<=280);
  }
});
const PLACES=Object.fromEntries(['c1','c2','p1','p2','p3','p6','a1','a2'].map((k,i)=>['m10ce-'+k,[2,0,1,2,0,1,2,0][i]]));
const model = () => H.mount().model;
test('skill assignments',()=>{
  const src=fs.readFileSync(path.join(__dirname,'../js/skill-map.js'),'utf8');
  for(const [suffix,keys] of [['why','c1 p1 p2 p3 a1'],['act','c2 p4 p5 p6 a2 a3']]){
    const row=src.split('\n').find(s=>s.includes("'m10-circle-equation'")&&s.includes('-'+suffix+"'"));
    assert.ok(row.includes(keys.split(' ').map(k=>'m10ce-'+k).join(' ')));
  }
});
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
  H.checkSeenBefore(lesson, states(), 'm10ce-p6');
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length)); };
  [0, 1].forEach((g) => assert.ok(most(answers(g), 3) < model().NEED, answers(g).join(''))); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});
/* ===== Pictures ===== */
test(ID + ': rule 91 on every figure', () => {
  H.rule91Negatives();
  const figs = H.allSvgs(lesson); assert.ok(figs.length >= 16);
  const bad = []; figs.forEach(([where, svg]) => { try { H.checkRule91Svg(svg, where); } catch (e) { bad.push(e.message); } }); assert.deepEqual(bad, []);
  assert.ok(Object.values(Q).some((q) => q.kind === 'connect' && q.figure && q.figure.svg.includes('<svg')), 'a connect question with a figure');
});

/* ===== Widget ===== */
const TASKS = ['m10ce-t1', 'm10ce-t2'];
const find = (w, role, v) => w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0];
const press = (w, role, v) => { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); };
const guess = (w, c, p) => { press(w, 'case', c); press(w, 'pick', p); };
const answers = (g) => plainCopy(model().GAMES[g].cases.map((c) => c.answer));
function states() {
  const w = H.mount(), out = [], snap = () => { H.checkRule91Svg(w.svg(), 'widget'); out.push({ vi: w.says('vi') + ' · ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' · ' + H.svgWords(w.svg(), 'en') }); };
  [0, 1].forEach((g) => { press(w, 'mode', g); answers(g).forEach((a, c) => { press(w, 'case', c); snap(); press(w, 'pick', a); snap(); }); });
  return out;
}
test('summary links, key points and text limits for grade 10',()=>{
  const KL=load({lessons:[ID]}).KL;
  assert.ok(S.summary.links.length>0);
  for(const link of S.summary.links)assert.ok(KL.nodes[link.lesson]);
  for(const prereq of KL.nodes[ID].prerequisites)assert.ok(S.summary.links.some(link=>link.lesson===prereq));
  for(const lang of ['vi','en']){
    for(const b of S.why.blocks){
      if(b.type==='text'||b.type==='callout')assert.ok(H.wordCount(b.text[lang])<=(b.type==='text'?40:45),b.text[lang]);
    }
    for(const k of S.summary.keyPoints)assert.ok(k.svg&&k.alt&&H.wordCount(k.text[lang])<=14,k.text[lang]);
  }
  const mcqs=Object.values(Q).filter(q=>q.type==='mcq');

  for(const lang of ['vi','en']){
    const longest=mcqs.filter(q=>q.options.filter(o=>!o.correct).every(o=>o.text[lang].length<H.right(q,lang).length));
    assert.ok(longest.length<=mcqs.length/3,longest.map(q=>q.id).join(' '));
  }
});
const get=k=>Q['m10ce-'+k];
const nums=s=>s.replace(/−/g,'-').match(/-?\d+/g).map(Number);
test('solve all eleven questions from givens',()=>{
  const data=k=>nums(get(k).prompt.vi.replace(/²/g,''));
  const right=k=>H.right(get(k),'vi');
  const [a,b,x,y]=data('c1');
  for(const o of get('c1').options){
    const [u,v]=nums(o.text.vi);
    assert.equal(!!o.correct,(u-a)**2+(v-b)**2===(x-a)**2+(y-b)**2);
  }
  const [h,k,r]=data('c2');
  assert.deepEqual(nums(right('c2').replace(/ /g,'')),[-h,-k,r*r]);
  assert.equal(Math.sqrt(data('p1')[2]),6);
  assert.equal(right('p1'),'Đọc bán kính');
  assert.equal(nums(right('p2'))[0],3**2);
  const [l,m,n,p]=data('p3');
  assert.equal(+right('p3'),Math.hypot(n-l,p-m)/2);
  const coefficients=id=>nums(get(id).prompt.vi.replace(/ /g,''));
  const radiusSq=([u,v,c])=>(u*u+v*v)/4-c;
  assert.equal(Math.sqrt(radiusSq(coefficients('p4'))),get('p4').answer);
  assert.equal(radiusSq(coefficients('p5')),-5);
  assert.match(get('p5').items[1].text.vi,/−5/);
  const [i,j,u,v]=data('p6');
  for(const o of get('p6').options){
    const [A,B,C]=nums(o.text.vi.replace(/ /g,''));
    assert.equal(!!o.correct,A*u+B*v===C&&A*(v-j)===B*(u-i));
  }
  const [near,far]=data('a1');
  assert.equal(far-near,2);
  assert.match(right('a1'),/Dời/);
  const [X,Y,R,U,V]=data('a2');
  assert.ok(Math.hypot(X-U,Y-V)>R);
  assert.match(right('a2'),/Ngoài/);
  const [s,t,d,z,w]=data('a3');
  assert.equal(s,z);assert.equal(w-t,d);
  assert.ok(get('a3').model.vi.includes('y = '+w));
});
test('scale and tangent geometry; all game choices',()=>{
  for(const [where,svg] of H.allSvgs(lesson)){
    for(const c of svg.matchAll(/<circle cx="200" cy="106" r="([.\d]+)" fill="#e0f2fe"/g)){
      const [,x,y]=svg.slice(c.index).match(/<circle cx="([.\d]+)" cy="([.\d]+)" r="6" fill="#c2410c"/);
      const ratio=Math.hypot(x-200,y-106)/c[1];
      assert.ok([1,Math.sqrt(5)/4,5/4].some(k=>Math.abs(k-ratio)<1e-7),where);
    }
  }
  model().GAMES.forEach((g,i)=>g.cases.forEach(c=>{
    const [x,y,r]=nums(c.ask.vi),d=x*x+y*y;
    assert.equal(c.opts[c.answer].vi,i?(d<r*r?'Bên trong':d===r*r?'Trên đường tròn':'Bên ngoài'):String(d));
    assert.equal(new Set(c.opts.map(o=>o.vi)).size,3);
    assert.doesNotMatch(c.before,/#e0f2fe/);
    const radius=Number(c.after.match(/<circle [^>]*r="([^"]+)"/)[1]);assert.ok(Math.abs(radius-87*(r||Math.sqrt(d))/Math.max(Math.sqrt(d),r||0))<1e-8);
  }));
});
