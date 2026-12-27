'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'm10-triangle-relations';
const H = require('./lesson-rules')(ID);

const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const PLACES = Object.fromEntries(Object.entries({c1:1,c2:2,p1:0,p2:3,p3:1,p6:2,a1:0,a2:3}).map(([k,v])=>['m10tr'+'-'+k,v]));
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
  assert.deepEqual(Object.keys(Q), ['c1', 'c2', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a1', 'a2', 'a3'].map((k) => 'm10tr-' + k));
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
  const ids = Array.from(src.matchAll(/'m10-triangle-relations'[^\n]*'(m10tr-[^']*)'/g), (m) => m[1].split(' ')).flat().sort();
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
const TASKS = ['m10tr-t1', 'm10tr-t2'];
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
  H.checkSeenBefore(lesson, states(), 'm10tr-p6');
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length)); };
  [0, 1].forEach((g) => assert.ok(most(answers(g), 3) < model().NEED, answers(g).join(''))); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});

const rad=d=>Math.PI*d/180;
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,a+' vs '+b);
const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
function angle(a,b,c){
  const u=dist(a,b),v=dist(b,c);
  return Math.acos((u*u+v*v-dist(a,c)**2)/(2*u*v))*180/Math.PI;
}
function vertices(svg){
  return svg.match(/<polygon points="([^"]+)"/)[1].split(' ').map(p=>p.split(',').map(Number));
}
test('Read the angles, circumdiameter, altitudes and chord from SVG coordinates',()=>{
  for(const [,svg] of H.allSvgs(lesson)){
    const [A,B,C]=vertices(svg), alpha=angle(B,A,C),beta=angle(A,B,C);
    const values=nums(H.svgWords(svg,'vi'),/(\d+)°/g);
    if(values.length)near(alpha,values[0]);
    const lines=Array.from(svg.matchAll(/<line [^>]+>/g),m=>['x1','y1','x2','y2'].map(k=>H.num(m[0],k)));
    if(svg.includes('<circle')){
      for(const v of [A,B,C])near(dist(v,[200,138]),96);
      near(dist(B,C)/Math.sin(rad(alpha)),192);
      if(lines.length){
        const D=lines[0].slice(2);
        near(dist(B,D),192);near(angle(B,C,D),90);
        near(angle(B,D,C),values.length?values[1]:alpha);
      }
    }else{
      if(values.length>1)near(beta,values[1]);
      if(lines.length){
        const [x,y,h,k]=lines.at(-1);
        near(x,C[0]);near(y,C[1]);near(x,h);near(k,A[1]);near(k,B[1]);
      }
    }
  }
});
test('Each game compares measured distances or triangle areas, before and after a miss',()=>{
  const w=H.mount();
  plainCopy(w.model.GAMES).forEach((game,g)=>{
    press(w,'mode',g);assert.equal(game.cases.length,6);
    game.cases.forEach((c,i)=>{
      const values=nums(c.ask.vi,/(\d+)°/g);
      const A=[150,178],B=[340,178];
      function measure(deg){
        const C=w.svg().match(/M340 178 H150 L([\d.]+) ([\d.]+)/).slice(1).map(Number);
        near(dist(A,C),120);near(angle(B,A,C),deg);
        return g?dist(A,B)*(178-C[1])/2:dist(B,C);
      }
      press(w,'case',i);
      const old=measure(g?values[0]:90);
      assert.equal(new Set(c.opts.map(o=>o.en)).size,3);
      press(w,'pick',(c.answer+1)%3);
      H.checkRule91Svg(w.svg(),'wrong guess');
      const change=measure(values.at(-1))-old;
      const expected=Math.abs(change)<1e-7?'Equal':change<0?(g?'Smaller':'Shorter'):(g?'Larger':'Longer');
      assert.equal(c.opts[c.answer].en,expected);
    });
  });
});
test('Solve each question from the data in both languages',()=>{
  for(const l of ['vi','en']){
    const question=k=>Q['m10tr-'+k];
    const data=k=>nums(question(k).prompt[l],/(\d+)/g);
    const ans=k=>H.right(question(k),l);
    const length=(b,c,A)=>Math.hypot(c-b*Math.cos(rad(A)),b*Math.sin(rad(A)));
    const area=(b,c,A)=>b*Math.sin(rad(A))*c/2;
    const ratio=(k,b,c)=>{
      const [A,B,C]=vertices(question(k).figure.svg);
      near(dist(A,C)/dist(A,B),b/c);
    };
    assert.ok(length(3,4,data('c1')[0])>5);assert.match(ans('c1'),/>/);
    const [b,c,A]=data('c2');near(area(b,c,A),parseFloat(ans('c2')));ratio('c2',b,c);
    const [u,v,T]=data('p1');ratio('p1',u,v);
    assert.equal(ans('p1'),'a² = '+u+'² + '+v+'² − '+2*u*v+' cos '+T+'°');
    assert.equal(ans('p2'),'AB/sin C');
    const [a,r,R]=data('p3');near(2*(R-r)*Math.sin(rad(a)),parseFloat(ans('p3')));
    near(length(...data('p4')),question('p4').answer);
    const [f,g,h]=data('p5'),D=180-f-g;
    assert.ok(question('p5').explain[l].includes(h+' · sin '+f+'° / sin '+D+'°'));
    const [j,k]=data('p6');
    assert.deepEqual([k,180-k].map(B=>180-j-B).filter(x=>x>0),[parseFloat(ans('p6'))]);
    const [base,L,M]=data('a1');
    const [P,U,V]=vertices(question('a1').figure.svg);
    near(angle(U,P,V),L);near(angle(P,U,V),M);
    const [m,n,o]=nums(ans('a1'),/(\d+)/g);
    near(m*Math.sin(rad(n))/Math.sin(rad(o)),base*dist(P,V)/dist(P,U));
    const [heading,x,y]=data('a2');near(length(x,y,heading),parseFloat(ans('a2')));ratio('a2',x,y);
    const [s,t,z,target]=data('a3');ratio('a3',t,s);
    const [size,shortfall]=nums(question('a3').model[l],/(\d+[,.]\d+) m²/g);
    near(area(s,t,z),size);near(target-size,shortfall);assert.ok(shortfall>0);
  }
});
