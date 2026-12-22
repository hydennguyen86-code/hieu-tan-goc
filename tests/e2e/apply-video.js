'use strict';
// The apply step shows one checked video of the real use before the questions
const L=require('./lib'),assert=require('node:assert/strict');
(async()=>{
  const {page,browser,errors}=await L.open({viewport:'phone'});
  try{
    await L.pickProfile(page,'p7');
    // every lesson now has a checked video; the last case strips them in the page to check the empty state
    for (const [id,want,strip] of [['p7-reflection',true],['m7-geo-real',true],['m3-clock',false,true]]) {
      await page.evaluate(async([id,strip])=>{
        await KL.loader.ensureLesson(id);
        if (strip) KL.lessons[id].videos=KL.lessons[id].videos.filter(v=>v.kind!=='video');
        const p=KL.store.active(); p.unlockAll=true;
        KL.STEPS.slice(0,5).forEach(step=>KL.mastery.stepDone(p,id,step));
        location.hash='#/lesson/'+id+'/apply';
      },[id,!!strip]);
      const step=page.locator('.step-body[data-step="apply"]');
      await step.waitFor();
      const info=await step.evaluate(el=>{
        const v=el.querySelector('.apply-video'), q=el.querySelector('.question,.q-card,[data-question]');
        return {video:!!v, link:v&&v.querySelector('a').href,
          before:!!(v&&q&&(v.compareDocumentPosition(q)&Node.DOCUMENT_POSITION_FOLLOWING))};
      });
      assert.equal(info.video,want,id);
      if (want) { assert.match(info.link,/youtube\.com\/watch\?v=|youtu\.be\//); assert.ok(info.before,id+': video before the question'); }
      await L.assertNoHScroll(page,id);
    }
    assert.deepEqual(errors,[]);
    console.log('Apply step shows a checked video before the questions');
  } finally { await browser.close(); }
})().catch(e=>{console.error(e);process.exit(1);});
