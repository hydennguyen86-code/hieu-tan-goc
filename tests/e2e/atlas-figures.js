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
        const cards = [...document.querySelectorAll('.model-card')];
        for (const card of cards) {
          const slider=card.querySelector('input');
          const outcomes=new Set();
          for(let v=+slider.min;v<=+slider.max;v+=+slider.step) {
            slider.value=v;
            slider.dispatchEvent(new Event('input'));
            if (/NaN|Infinity/.test(card.querySelector('svg').outerHTML)) throw Error('invalid SVG');
            outcomes.add(card.querySelector('.model-result').textContent);
          }
          if(outcomes.size<2) throw Error('unchanged result');
        }
        const images=[...document.querySelectorAll('.route-picture')];
        await Promise.all(images.map(async im=>{im.loading='eager';await im.decode();}));
        return cards.length;
      });
      total+=result;
      await L.assertNoHScroll(page,route.hash);
    }
    assert.ok(total>=11);
    assert.deepEqual(errors,[]);
    console.log(routes.length,'maps and',total,'interactive models OK');
  } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
