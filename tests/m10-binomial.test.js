'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'm10-binomial';
const H = require('./lesson-rules')(ID);

const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const chain = S.why.blocks.filter((b) => b.type === 'chain').flatMap((b) => b.items);
const plainCopy = (x) => JSON.parse(JSON.stringify(x));
test(ID + ': version 1, valid, question ids and kinds, right options spread, short lines', () => {
  assert.equal(lesson.version, 1);
  const KL = load({ lessons: [ID] }).KL;
  assert.deepEqual(plainCopy(KL.validate.lesson(KL.lessons[ID])), []);
  assert.deepEqual(Object.keys(Q), ['c1', 'c2', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a1', 'a2', 'a3'].map((k) => 'm10bn-' + k));
  H.checkQuestions(lesson, PLACES);
  H.checkBalance(lesson);
  assert.deepEqual(lesson.videos.map(v=>v.lang).sort(),['en','vi']);
  assert.equal(S.review.cards.length,5);
  assert.equal(S.why.blocks.filter(b=>b.kind==='myth').length,2);
  for(const l of ['vi','en']){
    chain.forEach(it=>assert.ok(H.wordCount(it.text[l])<=22,it.text[l]));
    S.why.blocks.filter(b=>b.type==='callout').forEach(b=>assert.ok(b.text[l].length<=140,b.text[l]));
    Object.values(Q).forEach(x=>assert.ok(H.wordCount(x.prompt[l])<=(x.id.includes('-c')?35:40),x.prompt[l]));
    Q['m10bn-a3'].points.forEach(p=>assert.ok(p[l].length<=90));
    assert.ok(Q['m10bn-a3'].model[l].length<=280);
  }
});
const PLACES=Object.fromEntries(['c1','c2','p1','p2','p3','p6','a1','a2'].map((k,i)=>['m10bn-'+k,[2,0,1,2,0,1,2,0][i]]));
const model = () => H.mount().model;
test('skill assignments',()=>{
  const src=fs.readFileSync(path.join(__dirname,'../js/skill-map.js'),'utf8');
  for(const [suffix,keys] of [['why','c1 p1 p2 p3 a1'],['act','c2 p4 p5 p6 a2 a3']]){
    const row=src.split('\n').find(s=>s.includes("'m10-binomial'")&&s.includes('-'+suffix+"'"));
    assert.ok(row.includes(keys.split(' ').map(k=>'m10bn-'+k).join(' ')));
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
  H.checkSeenBefore(lesson, states(), 'm10bn-p6');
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
const TASKS = ['m10bn-t1', 'm10bn-t2'];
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
const get=k=>Q['m10bn-'+k];
const nums=s=>s.replace(/−/g,'-').match(/-?\d+/g).map(Number);
function expand(a,b,n){
  let row=[1];
  for(let i=0;i<n;i++) row=Array.from({length:row.length+1},(_,j)=>a*(row[j-1]||0)+b*(row[j]||0));
  return row;
}
const ans=k=>H.right(get(k),'vi');
test('multiply out independently',()=>{
  assert.equal(expand(1,1,5)[2],10);assert.match(ans('c1'),/ba ngoặc/);
  const coefficient=(id,i)=>{
    const [a,b,n]=get(id).prompt.vi.match(/\((\d*)x ([+−] \d+)\)([⁴⁵])/).slice(1);
    return expand(Number(a||1),Number(b.replace('−','-').replace(' ','')),n==='⁴'?4:5)[i];
  };
  assert.equal(coefficient('c2',3),Number(ans('c2').replace('−','-')));
  assert.equal(coefficient('p1',2),54);assert.match(ans('p1'),/Bình phương/);
  assert.equal(expand(1,-1,4)[2],expand(1,1,4)[2]);assert.equal(ans('p2'),'6u²v²');
  const row=expand(1,1,5);assert.deepEqual(row,row.slice().reverse());assert.match(ans('p3'),/phần bù/);
  assert.equal(coefficient('p4',2),get('p4').answer);
  assert.equal([0,1,2,3,4].reduce((s,i)=>s+coefficient('p5',i),0),81);
  assert.equal(expand(1,13,5)[4]+'t⁴',ans('p6'));
  assert.match(ans('a1'),/lũy thừa cao/);
  const x=Number(get('a2').prompt.en.match(/0\.\d+/)[0]);
  assert.equal(1+5*x+10*x*x,Number(ans('a2').replace(',','.')));
  assert.ok(Math.abs((1+x)**5-1.1040808032)<1e-12);
  assert.ok(get('a3').model.en.includes((1.03**2).toFixed(4)));
});
test('all Pascal rows and signed predictions',()=>{
  const M=model();
  for(let n=1;n<=5;n++){
    const values=[...M.art(n,0,'K').matchAll(/>(\d+)<\/text>/g)].map(m=>+m[1]);
    assert.deepEqual(values.slice(-n-1),expand(1,1,n));
  }
  M.GAMES.forEach((g,i)=>g.cases.forEach(c=>{
    const [n,k]=nums(c.ask.vi);
    assert.equal(+c.opts[c.answer].vi,expand(i?-1:1,1,n)[k]);
    assert.equal(new Set(c.opts.map(o=>o.vi)).size,3);
    assert.equal((c.before.match(/>\?</g)||[]).length,n+1);
  }));
});
