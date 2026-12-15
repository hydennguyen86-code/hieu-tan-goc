'use strict';
const L = require('./lib');
const assert = require('node:assert/strict');
(async () => {
  const { browser,page,errors } = await L.open({viewport:'desktop'});
  try {
    page.setDefaultTimeout(5000);
    await L.pickProfile(page,'p7');
    await page.click('[data-nav="map"]');
    await page.waitForSelector('.route-summary');
    for (const [mode,selector] of [['journey','.route-summary'],['subject','.route-map'],['cross','.model-card']]) {
      if(mode !== 'journey') await page.click('.route-nav a[href^="#/map/' + mode + '"]');
      await page.waitForSelector(selector);
      if (mode === 'subject') await page.click('.atlas-course[data-course="hoahoc7"]');
      // cross mode keeps the course picked in subject mode (Hóa 7), so its models link chemistry lessons
      if (mode === 'cross') assert.ok(await page.locator('.model-card a[href^="#/lesson/c7-"]').count());
      for (const width of [1280,390]) {
        await page.setViewportSize({width,height:900});
        await page.evaluate(()=>window.scrollTo(0,0));
        if(process.env.SHOTS) await page.screenshot({path:process.env.SHOTS+'/'+mode+width+'.png',animations:'disabled'});
        await L.assertNoHScroll(page,mode);
        await page.evaluate(()=>document.documentElement.style.fontSize='200%');
        await L.assertNoHScroll(page,mode+' 200%');
        await page.evaluate(()=>document.documentElement.style.fontSize='');
      }
      await page.setViewportSize({width:1280,height:900});
    }
    await page.click('.route-diagram button:nth-child(3)');
    await page.waitForSelector('.route-stop[href="#/lesson/m3-measure"]');
    await page.evaluate(()=>location.hash='#/subject/hoahoc7');
    await page.click('.course-actions a[href^="#/map/subject/"]');
    await page.waitForSelector('.route-diagram[data-course="hoahoc7"] .route-chain');
    assert.deepEqual(errors,[]);
    console.log('Journey, subject, cross-grade 3/7 OK');
  } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
