'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'm10-trig-values';
const H = require('./lesson-rules')(ID);

const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const PLACES = Object.fromEntries(Object.entries({c1:1,c2:2,p1:0,p2:3,p3:1,p6:2,a1:0,a2:3}).map(([k,v])=>['m10tv'+'-'+k,v]));
const chain = S.why.blocks.filter((b) => b.type === 'chain').flatMap((b) => b.items);
const plainCopy = (x) => JSON.parse(JSON.stringify(x));
const model = () => H.mount().model;
const nums = (s, re) => Array.from(s.matchAll(re), (m) => Number(m[1].replace(/ /g, '').replace(',', '.')));
test(ID + ': version 1, valid, question ids and kinds, right options spread, short lines', () => {
  assert.equal(lesson.version, 1);
});
test(ID + ': schema', () => {
  const KL = load({ lessons: [ID] }).KL;
  assert.deepEqual(plainCopy(KL.validate.lesson(KL.lessons[ID])), []);
});
test(ID + ': questions and balance', () => {
  assert.deepEqual(Object.keys(Q), ['c1', 'c2', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a1', 'a2', 'a3'].map((k) => 'm10tv-' + k));
  H.checkQuestions(lesson, PLACES);
  H.checkBalance(lesson);
  assert.equal(S.review.cards.length,5);
  for(const item of S.summary.keyPoints){
    assert.ok(item.svg && item.alt && H.wordCount(item.text.vi)<=14);
  }
  for(const item of chain)assert.ok(item.svg && item.alt && item.text);
  assert.ok(S.why.blocks.length<=14);
  assert.equal(S.explore.tasks.length,2);
  assert.ok(S.explore.tasks.every(t=>t.auto));
  assert.deepEqual(answers(0),[0,2,2,1,1,0]);
  assert.deepEqual(answers(1),[2,0,0,1,1,2]);
  assert.deepEqual(lesson.videos.map(v=>v.lang),['vi','en']);
  assert.ok(S.why.blocks.filter(b=>b.kind==='myth').length>=2);
  for(const b of S.why.blocks) if(b.type==='callout') assert.ok(b.text.vi.length<=140);
  for(const l of ['vi','en']) {
    for(const x of chain) assert.ok(H.wordCount(x.text[l])<=22,x.text[l]);
    for(const x of Object.values(Q)) assert.ok(H.wordCount(x.prompt[l])<=(x.id.includes('-c')?35:40),x.prompt[l]);
  }
});
test(ID + ': skills in the map name exactly these questions', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'js', 'skill-map.js'), 'utf8');
  const ids = Array.from(src.matchAll(/'m10-trig-values'[^\n]*'(m10tv-[^']*)'/g), (m) => m[1].split(' ')).flat().sort();
  assert.deepEqual(ids, Object.keys(Q).sort());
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
  const figs = H.allSvgs(lesson); assert.ok(figs.length >= 20);
  const bad = []; figs.forEach(([where, svg]) => { try { H.checkRule91Svg(svg, where); } catch (e) { bad.push(e.message); } }); assert.deepEqual(bad, []);
  assert.ok(Object.values(Q).some((q) => q.kind === 'connect' && q.figure && q.figure.svg.includes('<svg')), 'a connect question with a figure');
});

/* ===== Widget ===== */
const TASKS = ['m10tv-t1', 'm10tv-t2'];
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
  H.checkSeenBefore(lesson, states(), 'm10tv-p6');
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length)); };
  [0, 1].forEach((g) => assert.ok(most(answers(g), 3) < model().NEED, answers(g).join(''))); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});

const rad=d=>d*Math.PI/180;
const close=(x,y)=>assert.ok(Math.abs(x-y)<1e-8,x+' ≠ '+y);
function rays(svg,base){
  return Array.from(svg.matchAll(/<line [^>]+>/g),m=>{
    const x=H.num(m[0],'x2')-200,y=base-H.num(m[0],'y2');
    close(Math.hypot(x,y),140);
    return Math.atan2(y,x)*180/Math.PI;
  });
}
test('Each radius, labelled angle, projection and reflected pair',()=>{
  for(const [,svg] of H.allSvgs(lesson)){
    const a=rays(svg,190);
    if(!a.length)continue;
    assert.match(svg,/M60 190 A140 140 0 0 1 340 190/);
    if(a.length===2)close(a[0]+a[1],180);
    const labels=nums(H.svgWords(svg,'vi'),/(\d+)°/g);
    if(labels.length&&!svg.includes('β'))labels.forEach((x,i)=>close(x,i===2?a[0]+a[1]:a[i]));
    for(const m of svg.matchAll(/M200 ([.\d]+) H([.\d]+) V190/g))close(Math.hypot(+m[1]-190,+m[2]-200),140);
  }
});
test('Recompute the fan positions before and after every wrong guess',()=>{
  const w=H.mount();
  plainCopy(w.model.GAMES).forEach((game,g)=>{
    press(w,'mode',g);
    assert.equal(game.cases.length,6);
    game.cases.forEach((c,i)=>{
      const a=parseFloat(c.ask.vi.match(/\d+/)[0]);
      press(w,'case',i);close(rays(w.svg(),196)[0],g?a:0);
      const x=Math.cos(rad(a));
      const answer=g?(180-a)+'°':Math.abs(x)<1e-8?'On the y-axis':x<0?'Left':'Right';
      assert.equal(c.opts[c.answer].en,answer);
      assert.equal(new Set(c.opts.map(o=>o.vi)).size,3);
      press(w,'pick',(c.answer+1)%3);
      H.checkRule91Svg(w.svg(),'miss');
      close(rays(w.svg(),196)[1],g?180-a:a);
    });
  });
});
test('Recompute both language versions from their givens',()=>{
  for(const lang of ['vi','en']){
    const data=k=>nums(Q['m10tv-'+k].prompt[lang],/(\d+)/g);
    const ans=k=>H.right(Q['m10tv-'+k],lang);
    const [x,r]=data('c1'), [y,d]=ans('c1').split('/').map(Number);
    close(Math.hypot(x/r,y/d),1);assert.ok(y>0);
    const [a,b]=data('c2');close(Math.cos(rad(a)),-Math.cos(rad(b)));assert.equal(ans('c2'),'−k');
    assert.ok(Math.cos(rad(data('p1')[0]))<0);
    assert.equal(ans('p2'),'(0, −1)');
    for(const o of Q['m10tv-p3'].options){
      const sum=nums(o.text[lang],/(\d+)/g).reduce((a,b)=>a+b);
      assert.equal(Math.abs(Math.cos(rad(sum)))<1e-10,!!o.correct);
    }
    const n=Q['m10tv-p4'].answer;assert.ok(n>90&&n<180);close(Math.sin(rad(n)),Math.sin(rad(data('p4')[0])));
    close(Math.sin(rad(data('p5')[0])),1/2);
    const [u,v]=data('p6');close(Math.tan(rad(u)),-Math.tan(rad(v)));assert.equal(ans('p6'),'−u');
    const [L,A]=data('a1');assert.equal(ans('a1'),L+' · sin '+A+'°');
    close(Math.abs(Math.tan(rad(data('a2')[0]))),Math.tan(rad(nums(ans('a2'),/(\d+)/g)[0])));
    const [R,B]=data('a3');close(R*Math.cos(rad(B)),-nums(Q['m10tv-a3'].model[lang],/(\d+) cm/g).at(-1));
  }
});
