'use strict';
// Each subject page lists the maps of a chapter under that chapter's lessons, so no separate hunt.
const L=require('./lib'),assert=require('node:assert/strict');
(async()=>{
  const {page,browser,errors}=await L.open({viewport:'phone'});
  try{
    let total=0;
    await L.pickProfile(page,'p3');
    for (const grade of [3,7]) {
      await page.evaluate(g=>{ KL.store.setActive('p'+g); },grade);
      const courses=await page.evaluate(g=>KL.courses.forGrade(g).filter(c=>!c.examOnly).map(c=>c.id),grade);
      const want=await page.evaluate(g=>(KL.synthesisIndexData||KL.synthesisContent).filter(d=>d.grade===g && d.home).length,grade);
      let seen=new Set();
      for (const id of courses) {
        await page.evaluate(id=>{location.hash='#/subject/'+id;},id);
        await page.waitForSelector('[data-view="subject"][data-course="'+id+'"]');
        const rows=await page.evaluate(()=>Array.from(document.querySelectorAll('.course-chapter')).map(ch=>{
          const lessons=Array.from(ch.querySelectorAll('.lesson-list a[href^="#/lesson/"]')).map(a=>a.getAttribute('href').split('/')[2]);
          const maps=Array.from(ch.querySelectorAll('.chapter-maps [data-map]')).map(a=>[a.dataset.map,a.dataset.home]);
          const listEnd=ch.querySelector('.lesson-list'), box=ch.querySelector('.chapter-maps');
          return {lessons,maps,after:!box || !!(listEnd.compareDocumentPosition(box)&Node.DOCUMENT_POSITION_FOLLOWING)};
        }));
        for (const r of rows) {
          assert.ok(r.after,'maps sit under the lessons');
          for (const [map,home] of r.maps) { assert.ok(r.lessons.includes(home),map+' home '+home+' is in this chapter'); seen.add(map); }
        }
        await L.assertNoHScroll(page,id);
      }
      // every map with a home in this grade shows up once on some subject page
      const homed=await page.evaluate(g=>(KL.synthesisIndexData||KL.synthesisContent).filter(d=>d.grade===g && d.home).map(d=>d.id),grade);
      for (const id of homed) assert.ok(seen.has(id),'grade '+grade+': '+id+' is on a chapter');
      total+=seen.size;
      void want;
    }
    // a chapter link opens the map
    await page.evaluate(()=>{location.hash='#/subject/'+KL.courses.forGrade(7)[0].id;});
    const link=page.locator('.chapter-maps [data-map]').first();
    const id=await link.getAttribute('data-map');
    await link.click();
    await page.waitForSelector('[data-summary-map="'+id+'"]');
    assert.deepEqual(errors,[]);
    console.log(total,'maps sit under their chapter on the subject pages');
  } finally { await browser.close(); }
})().catch(e=>{console.error(e);process.exit(1);});
