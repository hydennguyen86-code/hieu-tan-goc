'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'm10-vector-sum';
const H = require('./lesson-rules')(ID);

const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const chain = S.why.blocks.filter((b) => b.type === 'chain').flatMap((b) => b.items);
const plainCopy = (x) => JSON.parse(JSON.stringify(x));
test(ID + ': version 1, valid, question ids and kinds, right options spread, short lines', () => {
  assert.equal(lesson.version, 1);
  const KL = load({ lessons: [ID] }).KL;
  assert.deepEqual(plainCopy(KL.validate.lesson(KL.lessons[ID])), []);
  assert.deepEqual(Object.keys(Q), ['c1', 'c2', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a1', 'a2', 'a3'].map((k) => 'm10vs-' + k));
  H.checkQuestions(lesson, PLACES);
  H.checkBalance(lesson);
  assert.deepEqual(lesson.videos.map(v=>v.lang).sort(),['en','vi']);
  assert.equal(S.review.cards.length,5);
  assert.equal(S.why.blocks.filter(b=>b.kind==='myth').length,2);
  for(const l of ['vi','en']){
    chain.forEach(it=>assert.ok(H.wordCount(it.text[l])<=22,it.text[l]));
    S.why.blocks.filter(b=>b.type==='callout').forEach(b=>assert.ok(b.text[l].length<=140,b.text[l]));
    Object.values(Q).forEach(x=>assert.ok(H.wordCount(x.prompt[l])<=(x.id.includes('-c')?35:40),x.prompt[l]));
    Q['m10vs-a3'].points.forEach(p=>assert.ok(p[l].length<=90));
    assert.ok(Q['m10vs-a3'].model[l].length<=280);
  }
});
const PLACES=Object.fromEntries(['c1','c2','p1','p2','p3','p6','a1','a2'].map((k,i)=>['m10vs-'+k,[2,0,1,2,0,1,2,0][i]]));
const model = () => H.mount().model;
test('skill assignments',()=>{
  const src=fs.readFileSync(path.join(__dirname,'../js/skill-map.js'),'utf8');
  for(const [suffix,keys] of [['why','c1 p1 p2 p3 a1'],['act','c2 p4 p5 p6 a2 a3']]){
    const row=src.split('\n').find(s=>s.includes("'m10-vector-sum'")&&s.includes('-'+suffix+"'"));
    assert.ok(row.includes(keys.split(' ').map(k=>'m10vs-'+k).join(' ')));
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
  H.checkSeenBefore(lesson, states(), 'm10vs-p6');
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length)); };
  [0, 1].forEach((g) => assert.ok(most(answers(g), 3) < model().NEED, answers(g).join(''))); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});
function arrows(svg){
  return Array.from(svg.matchAll(/<path d="M(\d+),(\d+) L(\d+),(\d+) M([\d.]+),([\d.]+) L(\d+),(\d+) L([\d.]+),([\d.]+)/g),m=>{
    const [x,y,u,v,h,k,i,j,l,n]=m.slice(1).map(Number);
    assert.deepEqual([u,v],[i,j]);
    for(const a of [x,u])assert.equal((a-50)%30,0);
    for(const a of [y,v])assert.equal((a-32)%30,0);
    const dx=u-x, dy=v-y;
    assert.ok(Math.hypot(dx,dy)>0);
    assert.ok(Math.abs(Math.hypot(h-u,k-v)-14)<0.1);
    assert.ok(Math.abs((h+l-2*u)*dy-(k+n-2*v)*dx)<0.2*Math.hypot(dx,dy));
    assert.ok((h-u)*dx+(k-v)*dy<0);
    return [dx/30,(y-v)/30];
  });
}
test('all arrows start and end on the square grid and have aligned heads',()=>{
  H.allSvgs(lesson).forEach(([,svg])=>arrows(svg));
});
/* ===== Pictures ===== */
test(ID + ': rule 91 on every figure', () => {
  H.rule91Negatives();
  const figs = H.allSvgs(lesson); assert.ok(figs.length >= 24);
  const bad = []; figs.forEach(([where, svg]) => { try { H.checkRule91Svg(svg, where); } catch (e) { bad.push(e.message); } }); assert.deepEqual(bad, []);
  assert.ok(Object.values(Q).some((q) => q.kind === 'connect' && q.figure && q.figure.svg.includes('<svg')), 'a connect question with a figure');
});

/* ===== Widget ===== */
const TASKS = ['m10vs-t1', 'm10vs-t2'];
const find = (w, role, v) => w.role(role).all((x) => x.tag === 'button' && x.getAttribute('data-value') === String(v))[0];
const press = (w, role, v) => { const b = find(w, role, v); assert.ok(b && w.shown(b), role + ' ' + v); b.dispatch('click'); };
const guess = (w, c, p) => { press(w, 'case', c); press(w, 'pick', p); };
const answers = (g) => plainCopy(model().GAMES[g].cases.map((c) => c.answer));
function states() {
  const w = H.mount(), out = [], snap = () => { H.checkRule91Svg(w.svg(), 'widget'); out.push({ vi: w.says('vi') + ' · ' + H.svgWords(w.svg(), 'vi'), en: w.says('en') + ' · ' + H.svgWords(w.svg(), 'en') }); };
  [0, 1].forEach((g) => { press(w, 'mode', g); answers(g).forEach((a, c) => { press(w, 'case', c); snap(); press(w, 'pick', a); snap(); }); });
  return out;
}
const add=([a,b],[c,d])=>[a+c,b+d];
const sub=([a,b],[c,d])=>[a-c,b-d];
test('widget: reconstruct sums and ordered differences independently from the SVG and prompt',()=>{
  const w=H.mount();
  w.model.GAMES.forEach((g,gi)=>{
    press(w,'mode',gi);
    assert.equal(g.cases.length,6);
    g.cases.forEach((c,i)=>{
      press(w,'case',i);
      const before=arrows(w.svg());
      assert.equal(before.length,2);
      const [a,b]=before;
      const expected=gi?(/OB − OA/.test(c.ask.vi)?sub(b,a):sub(a,b)):add(a,b);
      const [x,y]=expected;
      const label=(y>0?'Trên':'Dưới')+' bên '+(x>0?'phải':'trái');
      assert.equal(c.opts[c.answer].vi,label);
      assert.equal(new Set(c.opts.map(o=>o.vi)).size,3);
      press(w,'pick',c.answer);
      assert.deepEqual(arrows(w.svg()),[a,b,expected]);
      const paths=Array.from(w.svg().matchAll(/<path d="M(\d+),(\d+) L(\d+),(\d+)/g),m=>m.slice(1).map(Number));
      assert.deepEqual(paths[2].slice(0,2),gi?paths[/OB − OA/.test(c.ask.vi)?0:1].slice(2):paths[0].slice(0,2));
    });
  });
});
test('both addition constructions, opposite arrows and difference',()=>{
  const [walk,join,para,group,swap,opp,stop,minus,diff]=chain.map(f=>arrows(f.svg));
  assert.deepEqual(walk,join.slice(0,2));
  for(const [a,b,c] of [join,para,swap,minus])assert.deepEqual(add(a,b),c);
  assert.deepEqual(join[2],para[2]);
  assert.deepEqual(add(add(group[0],group[1]),group[2]),group[3]);
  assert.deepEqual(add(...opp),[0,0]);
  assert.deepEqual(sub(diff[0],diff[1]),diff[2]);
  assert.equal(stop.length,1);
});
test('resultants and airspeed from both prompts and scaled drawings',()=>{
  const get=k=>Q['m10vs-'+k];
  for(const l of ['vi','en']){
    for(const k of ['p4','a2','a3']){
      const q=get(k), [x,y]=H.numbersIn(q.prompt[l]);
      const [a,b]=arrows(q.figure.svg);
      assert.equal(a[0]*b[0]+a[1]*b[1],0);
      assert.equal(Math.hypot(...a)/Math.hypot(...b),k==='p4'?y/x:x/y);
      const result=Math.sqrt(x*x+y*y);
      if(k==='p4'){
        assert.equal(q.answer,result);
        assert.equal(q.commonErrors[0].value,x+y);
      }else if(k==='a2'){
        assert.ok(H.right(q,l).includes(result+' km/h'));
        assert.deepEqual(add(a,b),[3,4]);
      }else{
        assert.ok(q.model[l].includes(result+' km/h'));
        assert.deepEqual(sub(a,b),[8,-6]);
        assert.equal(x/Math.hypot(...a),H.numbersIn(q.figure.alt[l])[0]);
      }
    }
  }
  const draw=k=>arrows(get(k).figure.svg);
  assert.deepEqual(add(...draw('c1')),[-4,4]);
  assert.deepEqual(sub(...draw('c2')),[-7,2]);
  assert.deepEqual(sub(...draw('p2')),[0,0]);
  const [a,b,c]=draw('p6');
  assert.deepEqual(sub(add(a,b),c),[3,0]);
  const [red,blue]=draw('a1');
  assert.ok(red[0]>-blue[0]&&blue[0]<0);
  assert.deepEqual(add(red,blue),add(add(red,[2,0]),add(blue,[-2,0])));
});
