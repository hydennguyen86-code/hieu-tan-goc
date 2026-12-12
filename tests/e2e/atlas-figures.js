'use strict';
const L = require('./lib');
const assert = require('node:assert/strict');
(async () => {
  const {browser,page,errors} = await L.open({viewport:'phone'});
  try {
    page.setDefaultTimeout(4500);
    await L.pickProfile(page,'p7');
    const routes = await page.evaluate(() => KL.GRADES.flatMap(grade => {
      const p = KL.store.active();
      if (!KL.graph.forGrade(grade).length) return [];
      const id = grade === 7 ? p.id : KL.store.createProfile('Test '+grade,grade).id;
      return ['cross/'+grade,...KL.courses.forGrade(grade).map(c=>KL.courses.lessons(c)[0]).filter(Boolean).map(x=>'subject/'+x)].map(hash=>({id,hash}));
    }));
    let total=0;
    for(const route of routes) {
      await page.evaluate(({id,hash})=>{KL.store.setActive(id); location.hash='#/map/'+hash;},route);
      await page.waitForSelector('.route-diagram h2');
      await page.waitForFunction(hash => hash.startsWith('cross/') ?
        document.querySelector('.route-diagram .atlas-menu button[aria-pressed=true]')?.textContent.includes(hash.split('/')[1]) :
        document.querySelector('.route-diagram')?.dataset.course === KL.courses.ofLesson(hash.split('/')[1]).id,route.hash);
      const result = await page.evaluate(async () => {
        const paths=document.querySelector('.route-paths');
        if(paths) {
          const course=KL.courses.get(document.querySelector('.route-diagram').dataset.course);
          const ids=KL.courses.lessons(course);
          const edges=[];
          const roots=Array.from(paths.querySelectorAll('.route-roots [data-stop]'),a=>a.dataset.stop);
          for(const chain of paths.querySelectorAll('.route-chain')) {
            let sources=Array.from(chain.querySelectorAll('.route-sources [data-stop]'),a=>a.dataset.stop);
            for(const target of chain.querySelectorAll(':scope > [data-stop]')) {
              for(const source of sources) edges.push(source+'>'+target.dataset.stop);
              sources=[target.dataset.stop];
            }
          }
          const expected=ids.flatMap(id=>KL.nodes[id].prerequisites.map(before=>before+'>'+id));
          if(JSON.stringify(edges.sort())!==JSON.stringify(expected.sort())) throw Error('incorrect edges '+course.id);
          if(roots.join()!==ids.filter(id=>!KL.nodes[id].prerequisites.length).join()) throw Error('incorrect roots '+course.id);
          if(!document.querySelector('.route-concepts')) throw Error('no examples '+course.id);
        } else {
          const grade=Number(location.hash.split('/').pop());
          const local=Array.from(document.querySelectorAll('.model-card')).some(card=>{
            const stops=Array.from(card.querySelectorAll('[data-stop]'),a=>KL.nodes[a.dataset.stop]);
            return stops.length===2 && stops.every(n=>n.grade===grade) && stops[0].subject!==stops[1].subject;
          });
          if(!local) throw Error('no local cross-subject model '+grade);
        }
        const cards = [...document.querySelectorAll('.model-card')];
        if (cards.length>1) {
          const menu=document.querySelector('.model-directory');
          menu.open=true;
          const links=menu.querySelectorAll('button');
          if(links.length!==cards.length) throw Error('incomplete directory');
          links[links.length-1].click();
          if(document.activeElement!==cards[cards.length-1].querySelector('h3')) throw Error('wrong experiment');
          cards[cards.length-1].querySelector('.model-return').click();
          if(document.activeElement!==menu.querySelector('summary')) throw Error('return focus');
        }
        for (const card of cards) {
          const slider=card.querySelector('input');
          const outcomes=new Set();
          const mission=card.querySelector('.model-mission');
          let hits=0;
          for(let v=+slider.min;v<=+slider.max;v+=+slider.step) {
            slider.value=v;
            slider.dispatchEvent(new Event('input'));
            if (/NaN|Infinity/.test(card.querySelector('svg').outerHTML)) throw Error('invalid SVG');
            if(mission?.dataset.reached==='true') hits++;
            outcomes.add(card.querySelector('.model-result').textContent);
          }
          if(card.querySelector('.model-task details') && (!mission || hits!==1)) throw Error('invalid target '+card.querySelector('h3').textContent);
          const first=slider.defaultValue;
          const pin=card.querySelector('.model-pin');
          const saved=card.querySelector('.model-saved');
          const live=card.querySelector('.model-live');
          const reset=card.querySelector('.model-reset');
          reset.click();
          pin.click();
          const snapshot=saved.querySelector('svg').outerHTML;
          if(saved.hidden || snapshot!==live.querySelector('svg').outerHTML) throw Error('pin mismatch');
          slider.value=first===slider.max?slider.min:slider.max;
          slider.dispatchEvent(new Event('input'));
          if(saved.querySelector('svg').outerHTML!==snapshot ||
             live.querySelector('svg').outerHTML===snapshot) throw Error('comparison failed');
          const task=card.querySelector('.model-transfer');
          if(task) {
            task.open=true;
            const answers=task.querySelectorAll('button');
            const status=task.querySelector('[role=status]');
            for(const b of answers){
              b.click();
              if(!status.textContent || b.getAttribute('aria-pressed')!=='true') throw Error('missing feedback');
            }
          }
          if(card.scrollWidth>card.clientWidth+1) throw Error('comparison overflow '+card.querySelector('h3').textContent);
          reset.click();
          if(!saved.hidden || saved.children.length || slider.value!==first ||
             card.querySelector('.model-transfer[open]') || live.querySelector('svg').outerHTML!==snapshot)
            throw Error('reset failed');
          if(outcomes.size<2) throw Error('unchanged result');
        }
        const images=[...document.querySelectorAll('.route-picture')];
        await Promise.all(images.map(async im=>{im.loading='eager';await im.decode();}));
        return cards.length;
      });
      total+=result;
      await L.assertNoHScroll(page,route.hash);
    }
    assert.ok(total>=30);
    assert.deepEqual(errors,[]);
    console.log(routes.length,'maps and',total,'interactive models OK');
  } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
