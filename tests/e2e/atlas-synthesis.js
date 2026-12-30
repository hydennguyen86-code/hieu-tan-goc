'use strict';
const assert = require('node:assert/strict');
const L = require('./lib');
(async () => {
  const {browser,page,errors} = await L.open({viewport:'desktop'});
  try {
    page.setDefaultTimeout(5000);
    await L.pickProfile(page,'p7');
    await page.evaluate(()=>{
      window.testProfiles={3:'p3',7:'p7'};
      for(const g of [1,2,4,5,6,8,9,10,11,12]) {
        const p=KL.store.createProfile('Test '+g,g);
        window.testProfiles[g]=p.id;
      }
    });
    const maps=[
      ['chemistry','subject/c7-atom',8,7],['life','cross/7',7,7],
      ['stop','subject/p7-speed',4,4],['ratio','subject/m7-proportion',4,4],
      ['plant','subject/b7-plant-transport',6,6],['garden','subject/m3-perimeter-area',7,6],
      ['water','subject/s3-states',4,4],['weather','cross/3',5,5]
    ];
    maps.push(...await page.evaluate(()=>(KL.synthesisIndexData || KL.synthesisContent).map(d=>[
      d.id,(d.course==='cross'?'cross/'+d.grade:'subject/'+(d.firstLesson || d.rows[0][0].lesson))+'/'+d.id,
      d.nodeCount || d.rows.flat().length,d.edgeCount || d.captions.flat().length,d.grade
    ])));
    const lessons=new Set();
    for (const [kind,hash,count,edges,grade] of maps) {
      if(grade) await page.evaluate(g=>KL.store.setActive(window.testProfiles[g]),grade);
      if(kind==='garden') await page.evaluate(()=>KL.store.setActive('p3'));
      await page.evaluate(hash=>{location.hash='#/map/'+hash;},hash);
      const frame=page.locator('[data-summary-map="'+kind+'"]');
      await frame.waitFor();
      await frame.evaluate(f=>Promise.all([...f.querySelectorAll('img')].map(im=>im.decode())));
      await frame.locator('.syn-recall-btn').click();
      assert.equal(await frame.locator('.syn-edge > .bi:first-child:visible').count(),0);
      await frame.locator('.syn-edge').first().click();
      assert.equal(await frame.locator('.syn-edge > .bi:first-child:visible').count(),1);
      await frame.locator('.syn-recall-btn').click();
      if(await frame.locator('.syn-lab').count()){
        await frame.locator('.syn-lab > summary').click();
        await frame.locator('.syn-lab input').waitFor();
        await frame.locator('.syn-lab > summary').click();
      }
      for (const lang of ['vi','both','en']) {
        await page.click('[data-lang-btn="'+lang+'"]');
        for(const [width,size] of [[1280,100],[390,100],[768,100],[390,200]]) {
          await page.setViewportSize({width,height:900});
          await page.evaluate(size=>{document.documentElement.style.fontSize=size+'%';},size);
          await page.evaluate(async()=>{await document.fonts.ready;await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));});
          await L.assertNoHScroll(page,kind+width);
          const issues=await frame.evaluate((f,[count,edges])=>{
            const bad=[];
            const nodes=[...f.querySelectorAll('.syn-node')];
            const labels=[...f.querySelectorAll('.syn-edge')];
            const paths=[...f.querySelectorAll('.syn-grid > svg path')];
            if(nodes.length!==count || paths.length!==edges || labels.length!==edges) bad.push('incomplete');
            for(const a of nodes) if(!KL.nodes[a.hash.split('/').pop()]) bad.push(a.hash);
            const bounds=[...nodes,...labels].map(el=>el.getBoundingClientRect());
            bounds.forEach((r,i)=>bounds.slice(i+1).forEach(s=>{
              if(r.left<s.right && r.right>s.left && r.top<s.bottom && r.bottom>s.top) bad.push('overlap '+i);
            }));
            paths.forEach((path,i)=>{
              const origin=path.ownerSVGElement.getBoundingClientRect();
              const length=path.getTotalLength();
              if(!length) bad.push('empty path');
              for(let l=3;l<length;l+=4) {
                const pt=path.getPointAtLength(l), x=pt.x+origin.left, y=pt.y+origin.top;
                bounds.forEach((r,k)=>{
                  if(k!==nodes.length+i && x>r.left+1 && x<r.right-1 && y>r.top+1 && y<r.bottom-1) bad.push('path '+i+' hits '+k);
                });
              }
            });
            return [...new Set(bad)];
          },[count,edges]);
          if (lang==='vi' && size===100 && width!==768 && process.env.SHOTS) {
            const tag=await page.addStyleTag({content:'.header {position:static!important}'});
            await frame.screenshot({path:process.env.SHOTS+'/'+kind+width+'.png',animations:'disabled'});
            await tag.evaluate(el=>el.remove());
          }
          assert.deepEqual(issues,[],kind+' '+lang+' '+width+' '+size+' '+issues);
        }
        await page.evaluate(()=>{document.documentElement.style.fontSize='';});
      }
      for (const id of await frame.locator('.syn-node').evaluateAll(nodes=>nodes.map(n=>n.hash.split('/').pop()))) lessons.add(id);
      for(const edge of await frame.locator('.syn-edge').all()) {
        await edge.click();
        assert.equal(await frame.locator('.syn-node.syn-lit').count(),2);
        assert.equal(await frame.locator('path.syn-lit').count(),1);
      }
      const feedback=new Set();
      for(const button of await frame.locator('.syn-options button').all()) {
        await button.click();
        feedback.add(await frame.locator('.syn-answer strong').innerText());
      }
      assert.equal(feedback.size,2);
      await frame.locator('.syn-node').first().click();
      await page.waitForSelector('.step-body,[data-view="lesson-locked"]');
    }
    await page.setViewportSize({width:390,height:844});
    // a map with a home lesson shows only there (max 2 per lesson); a map without one shows in every lesson it links
    const homes=await page.evaluate(ids=>ids.filter(id=>(KL.synthesisIndexData || KL.synthesisContent).some(d=>
      d.home ? d.home===id : (d.lessons ? d.lessons.includes(id) : d.rows.some(row=>row.some(n=>n.lesson===id))))),[...lessons]);
    assert.ok(homes.length>0);
    for (const id of homes) {
      await page.evaluate(id=>{
        KL.store.setActive(window.testProfiles[KL.nodes[id].grade]);
        const p=KL.store.active();
        p.unlockAll=true;
        KL.STEPS.slice(0,5).forEach(step=>KL.mastery.stepDone(p,id,step));
        location.hash='#/lesson/'+id+'/apply';
      },id);
      // cross-subject maps sit after the basic exercises, in the apply step
      const step=page.locator('.lesson[data-lesson="'+id+'"] .step-body[data-step="apply"]');
      await step.locator('.syn-lessons .syn-here').first().waitFor({state:'attached'});
      assert.equal(await page.locator('.step-body[data-step="summary"] .syn-lessons').count(),0);
      await L.assertNoHScroll(page,id);
      for(const panel of await step.locator('.syn-panel').all()) {
        await panel.evaluate(el=>{ el.open=true; });
        await panel.locator('.syn-here').first().waitFor({state:'attached'});
      }
    }
    console.log(homes.length,'lessons show their maps in the apply step');
    assert.deepEqual(errors,[]);
    console.log(maps.length,'maps',maps.length*12,'layouts',maps.reduce((n,m)=>n+m[3],0),'edges and lesson links OK');
  } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
