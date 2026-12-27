'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'm10-quadratic-sign';
const H = require('./lesson-rules')(ID);

const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const chain = S.why.blocks.filter((b) => b.type === 'chain').flatMap((b) => b.items);
const plainCopy = (x) => JSON.parse(JSON.stringify(x));
test(ID + ': version 1, valid, question ids and kinds, right options spread, short lines', () => {
  assert.equal(lesson.version, 1);
  const KL = load({ lessons: [ID] }).KL;
  assert.deepEqual(plainCopy(KL.validate.lesson(KL.lessons[ID])), []);
  assert.deepEqual(Object.keys(Q), ['c1', 'c2', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a1', 'a2', 'a3'].map((k) => 'm10qs-' + k));
  H.checkQuestions(lesson, PLACES);
  H.checkBalance(lesson);
  assert.deepEqual(lesson.videos.map(v=>v.lang).sort(),['en','vi']);
  assert.equal(S.review.cards.length,5);
  assert.equal(S.why.blocks.filter(b=>b.kind==='myth').length,2);
  for(const l of ['vi','en']){
    chain.forEach(it=>assert.ok(H.wordCount(it.text[l])<=22,it.text[l]));
    S.why.blocks.filter(b=>b.type==='callout').forEach(b=>assert.ok(b.text[l].length<=140,b.text[l]));
    Object.values(Q).forEach(x=>assert.ok(H.wordCount(x.prompt[l])<=(x.id.includes('-c')?35:40),x.prompt[l]));
    Q['m10qs-a3'].points.forEach(p=>assert.ok(p[l].length<=90));
    assert.ok(Q['m10qs-a3'].model[l].length<=280);
  }
});
const PLACES=Object.fromEntries(['c1','c2','p1','p2','p3','p6','a1','a2'].map((k,i)=>['m10qs-'+k,[2,0,1,2,0,1,2,0][i]]));
const model = () => H.mount().model;
test('skill assignments',()=>{
  const src=fs.readFileSync(path.join(__dirname,'../js/skill-map.js'),'utf8');
  for(const [suffix,keys] of [['why','c1 p1 p2 p3 a1'],['act','c2 p4 p5 p6 a2 a3']]){
    const row=src.split('\n').find(s=>s.includes("'m10-quadratic-sign'")&&s.includes('-'+suffix+"'"));
    assert.ok(row.includes(keys.split(' ').map(k=>'m10qs-'+k).join(' ')));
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
  H.checkSeenBefore(lesson, states(), 'm10qs-p6');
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
const TASKS = ['m10qs-t1', 'm10qs-t2'];
const find = (w, role, v) => w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0];
const press = (w, role, v) => { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); };
const guess = (w, c, p) => { press(w, 'case', c); press(w, 'pick', p); };
const answers = (g) => plainCopy(model().GAMES[g].cases.map((c) => c.answer));
function states() {
  const w = H.mount(), out = [], snap = () => { H.checkRule91Svg(w.svg(), 'widget'); out.push({ vi: w.says('vi') + ' · ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' · ' + H.svgWords(w.svg(), 'en') }); };
  [0, 1].forEach((g) => { press(w, 'mode', g); answers(g).forEach((a, c) => { press(w, 'case', c); snap(); press(w, 'pick', a); snap(); }); });
  return out;
}

const get=k=>Q['m10qs-'+k];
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
  for(const lang of ['vi','en']){
    const rows=Object.values(Q).filter(x=>x.type==='mcq');
    const longest=rows.filter(x=>x.options.filter(o=>!o.correct).every(o=>o.text[lang].length<H.right(x,lang).length));
    assert.ok(longest.length*3<=rows.length,longest.map(x=>x.id).join(','));
  }
});
const nums=s=>Array.from(s.matchAll(/−?\d+(?:[.,]\d+)?/g),m=>Number(m[0].replace('−','-').replace(',','.')));
test('all cases have three distinct choices and reveal a new picture',()=>{
  model().GAMES.forEach(g=>g.cases.forEach(c=>{
    for(const l of ['vi','en'])assert.equal(new Set(c.opts.map(o=>o[l])).size,3);
    assert.notEqual(c.before,c.after);
  }));
});
function curve(svg,f){
  const d=svg.match(/<path d="([^"]+)" fill="none" stroke="#0369a1"/)[1];
  const points=[...d.matchAll(/[ML]([\d.]+) ([\d.]+)/g)];
  assert.ok(points.length>30);
  for(const [,x,y] of points)assert.ok(Math.abs(f((x-200)/44)-(136-y)/20)<0.0001);
}
const right=k=>H.right(get(k),'vi');
test('signs, intervals and contextual restrictions',()=>{
  for(const l of ['vi','en']){
    const n=k=>nums(get(k).prompt[l]);
    const [u,v,x]=n('c1');assert.ok(-(x-u)*(x-v)>0);assert.match(right('c1'),/phía trên/);
    assert.deepEqual(nums(right('c2')),[n('c2')[0]]);
    assert.ok(n('p1')[0]>0);assert.match(right('p1'),/dương/);
    assert.equal(nums(right('p2'))[0],-n('p2')[0]);
    const f=x=>x*x+x-2,r=n('p3')[0];assert.ok(f(r-.01)<0&&f(r+.01)>0);assert.match(right('p3'),/âm sang dương/);
    const [a,b]=n('p4');assert.equal(get('p4').answer,b-a-1);
    const [m,c]=n('p5'),[s,t]=nums(get('p5').items[0].text.vi);assert.equal(s+t,m);assert.equal(s*t,c);
    const z=Math.sqrt(n('p6')[0]);assert.deepEqual(nums(right('p6')),[-z,z]);assert.match(right('p6'),/^\(.*\)$/);
    const [p,q,h]=n('a1');assert.ok(-(h-p)*(h-q)<0);assert.match(right('a1'),/lỗ/);
    const [lo,add,end]=n('a2');assert.deepEqual(nums(right('a2')),[Math.max(lo,-add),end]);
    const [sum,,,prod]=n('a3');const roots=nums(get('a3').model[l]).slice(-2);assert.equal(roots[0]+roots[1],sum);assert.equal(roots[0]*roots[1],prod);
  }
  [x=>x*x-1,x=>x*x-4,x=>4-x*x,null,x=>(x-1)**2,x=>-1-x*x].forEach((f,i)=>{if(f)curve(chain[i].svg,f)});
  curve(get('p3').figure.svg,x=>x*x+x-2);
  model().GAMES.forEach((g,j)=>g.cases.forEach(c=>{
    const s=H.svgWords(c.before,'vi'),o=c.opts[c.answer].vi;
    if(!j){
      const k=nums(s)[0],x=+c.ask.vi.split('= ')[1].split(',')[0],f=x=>s.includes('= x²')?x*x-k:k-x*x;
      assert.equal(o,['< 0','= 0','> 0'][Math.sign(f(x))+1]);curve(c.after,f);
    }else{
      const [a,b]=nums(s),x=(a+b)/2,y=(x-a)*(x-b)*(s.includes('−(')?-1:1);
      assert.equal(o,(s.includes('&gt;')?y>0:y<0)?'Giữa hai nghiệm':'Hai khoảng ngoài');
    }
  }));
});

