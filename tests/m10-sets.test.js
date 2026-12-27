'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { load } = require('./helpers');
const ID = 'm10-sets';
const H = require('./lesson-rules')(ID);

const lesson = JSON.parse(JSON.stringify(H.readLesson()).replace(/\u00a0/g, ' ')), Q = H.questions(lesson), S = lesson.steps;
const PLACES = Object.fromEntries(Object.entries({c1:1,c2:2,p1:0,p2:3,p3:1,p6:2,a1:0,a2:3}).map(([k,v])=>['m10st'+'-'+k,v]));
const chain = S.why.blocks.filter((b) => b.type === 'chain').flatMap((b) => b.items);
const plainCopy = (x) => JSON.parse(JSON.stringify(x));
const model = () => H.mount().model;
const words = (o) => JSON.stringify(o, (k, v) => (k === 'svg' ? undefined : v));
const nums = (s, re) => Array.from(s.matchAll(re), (m) => Number(m[1].replace(/ /g, '').replace(',', '.')));
test(ID + ': version 1, valid, question ids and kinds, right options spread, short lines', () => {
  assert.equal(lesson.version, 1);
});
test(ID + ': schema', () => {
  const KL = load({ lessons: [ID] }).KL;
  assert.deepEqual(plainCopy(KL.validate.lesson(KL.lessons[ID])), []);
});
test(ID + ': questions and balance', () => {
  assert.deepEqual(Object.keys(Q), ['c1', 'c2', 'p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'a1', 'a2', 'a3'].map((k) => 'm10st-' + k));
  H.checkQuestions(lesson, PLACES);
  H.checkBalance(lesson);
  assert.equal(S.review.cards.length,5);
  assert.deepEqual(Array.from(lesson.videos).map(v => v.lang),['vi','en']);
  assert.ok(S.why.blocks.filter(b=>b.kind==='myth').length>=2);
  for(const b of S.why.blocks) if(b.type==='callout') assert.ok(b.text.vi.length<=140);
  for(const l of ['vi','en']) {
    for(const x of chain) assert.ok(H.wordCount(x.text[l])<=22,x.text[l]);
    for(const x of Object.values(Q)) assert.ok(H.wordCount(x.prompt[l])<=(x.id.includes('-c')?35:40),x.prompt[l]);
  }
});
test(ID + ': skills in the map name exactly these questions', () => {
  const src = fs.readFileSync(path.join(__dirname, '..', 'js', 'skill-map.js'), 'utf8');
  const ids = Array.from(src.matchAll(/'m10-sets'[^\n]*'(m10st-[^']*)'/g), (m) => m[1].split(' ')).flat().sort();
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
const TASKS = ['m10st-t1', 'm10st-t2'];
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
  H.checkSeenBefore(lesson, states(), 'm10st-p6');
});
test('widget: no simple rhythm of places (fixed step, alternating, to and fro) reaches the target', () => {
  const most = (a, n) => { const P = [], fro = [...Array(n).keys(), ...Array.from({ length: n - 2 }, (_, i) => n - 2 - i)];
    for (let s = 0; s < n; s++) for (let d = 0; d < n; d++) { P.push(a.map((_, i) => (s + d * i) % n)); P.push(a.map((_, i) => (i % 2 ? d : s))); }
    fro.forEach((_, s) => P.push(a.map((_, i) => fro[(s + i) % fro.length])));
    return Math.max(...P.map((p) => p.filter((v, i) => v === a[i]).length)); };
  [0, 1].forEach((g) => assert.ok(most(answers(g), 3) < model().NEED, answers(g).join(''))); assert.ok(most([1, 0, 2, 1, 0, 2], 3) >= 4, 'negative');
});

test('Counts from the questions and the three disjoint regions',()=>{
  for(const lang of ['vi','en']){
    const p=Q['m10st-p4'], [a,b,both]=nums(p.prompt[lang],/(\d+)/g);
    const A=Array.from({length:a},(_,i)=>i);
    const B=Array.from({length:b},(_,i)=>i+a-both);
    assert.equal(new Set(A.concat(B)).size,p.answer);
    assert.deepEqual(p.commonErrors.map(e=>e.value),[a+b,a+b-2*both]);
    const open=Q['m10st-a3'],[size,singers,dancers]=nums(open.prompt[lang],/(\d+)/g);
    assert.equal(nums(open.model[lang],/(\d+)/g).at(-1),Math.max(0,singers+dancers-size));
    const [x,y,z]=nums(H.svgWords(chain[8].svg,lang),/(\d+)/g);
    assert.equal(x+y+z,nums(H.svgWords(chain[8].svg,lang),/(\d+)/g).at(-1));
  }
});

test('Endpoints on the same scale agree with the interval brackets and answers',()=>{
  for(const key of ['c2','p6','a2']){
    const question=Q['m10st-'+key];
    const pairs=Array.from(question.prompt.vi.matchAll(/([\[(])(−?\d+); (\d+)([\])])/g),
      m=>[Number(m[2].replace('−','-')),+m[3],m[1]==='[',m[4]===']']);
    const ends=Array.from(question.figure.svg.matchAll(/class="end" cx="([\d.]+)"[^>]*fill="([^"]+)"/g),m=>[+m[1],m[2]!=='#fff']);
    assert.equal(ends.length,4);
    const [a,b]=pairs,scale=(ends[1][0]-ends[0][0])/(a[1]-a[0]);
    [a,b].forEach((r,i)=>[0,1].forEach(j=>{
      const [x,closed]=ends[2*i+j];
      assert.ok(Math.abs(x-ends[0][0]-(r[j]-a[0])*scale)<1e-6);
      assert.equal(closed,r[j+2]);
    }));
    const contains=([lo,hi,left,right],n)=>(n>lo||left&&n===lo)&&(n<hi||right&&n===hi);
    const found=[];
    for(let n=a[0];n<=b[1];n+=0.5){
      if(key==='p6'?contains(pairs[2],n)&&!contains(a,n)&&!contains(b,n):contains(a,n)&&contains(b,n))found.push(n);
    }
    const right=H.right(question,'vi');
    if(key==='a2') {
      assert.equal(right,'('+b[0]+'; '+a[1]+')');
      assert.equal(found[0],b[0]+0.5);
      assert.equal(found.at(-1),a[1]-0.5);
    } else assert.deepEqual(found,nums(right,/(\d+)/g));
  }
  assert.deepEqual(Q['m10st-p5'].items.map(it=>it.text.vi),['[−8; +∞)','[−8; 6)','(−2; 6)']);
});

test('Recompute the game answers from dot coordinates or inequalities, including both boundaries',()=>{
  const w=H.mount();
  plainCopy(w.model.GAMES).forEach((game,g)=>{
    press(w,'mode',g);
    assert.equal(game.cases.length,6);
    game.cases.forEach((c,i)=>{
      press(w,'case',i);
      const numbers=nums(c.ask.vi,/(\d+)/g);
      const values=c.opts.map(o=>+o.vi);
      assert.equal(new Set(values).size,3);
      if(!g){
        const regions=[0,0,0];
        for(const m of w.svg().matchAll(/class="member" cx="(\d+)" cy="(\d+)"/g)){
          const [l,r]=[140,260].map(x=>Math.hypot(+m[1]-x,+m[2]-147));
          assert.ok([l,r].every(d=>Math.abs(d-96)>9));
          assert.ok(l<96||r<96);
          regions[l>96?2:r>96?0:1]++;
        }
        assert.deepEqual(regions,numbers);
        assert.equal(values[c.answer],regions.reduce((a,b)=>a+b));
      } else {
        const [a,b]=numbers, [l,r]=c.ask.vi.match(/[<≤]/g);
        const valid=values.filter(n=>(l==='≤'?a<=n:a<n)&&(r==='≤'?n<=b:n<b));
        assert.deepEqual(valid,[values[c.answer]]);
        assert.doesNotMatch(w.svg(),/<circle/);
      }
      press(w,'pick',(c.answer+1)%3);
      H.checkRule91Svg(w.svg(),'incorrect guess');
      if(g)assert.deepEqual(Array.from(w.svg().matchAll(/<circle[^>]*fill="([^"]+)"/g),m=>m[1]!=='#fff'),c.ask.vi.match(/[<≤]/g).map(s=>s==='≤'));
    });
  });
});
