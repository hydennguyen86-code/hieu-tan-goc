'use strict';
const assert=require('node:assert/strict');
const L=require('./lib');
(async()=>{
 const {page,browser,errors}=await L.open({viewport:'phone'});
 try {
  page.setDefaultTimeout(6000);
  await L.pickProfile(page,'p7');
  for(const grade of [7,3]) {
    await page.evaluate(g=>{ KL.store.setActive('p'+g); location.hash='#/map'; },grade);
    await page.click('.syn-index summary');
    const search=page.locator('.syn-index input');
    const cards=page.locator('.syn-index-entry:visible');
    const count=await cards.count();
    const subject=page.locator('.syn-index select');
    await subject.selectOption('cross');
    assert.ok(await cards.count()>0 && await cards.count()<count);
    assert.equal(await page.locator('.syn-index-entry:not([data-course="cross"]):visible').count(),0);
    await subject.selectOption('');
    if(grade===7){
      await search.fill('co2');
      assert.ok(await cards.count()>0);
    }
    await search.fill(grade===7?'nguyen tu':'tien thua');
    assert.ok(await cards.count()>0 && await cards.count()<count);
    await cards.first().click();
    await page.waitForSelector('.syn-frame');
    const key=await page.locator('.syn-frame').getAttribute('data-summary-map');
    assert.ok(page.url().endsWith('/'+key));
    await page.reload();
    await page.waitForSelector('[data-summary-map="'+key+'"]');
    await page.click('.syn-picker summary');
    await page.click('.syn-choice[aria-pressed="false"]');
    assert.notEqual(await page.locator('.syn-frame').getAttribute('data-summary-map'),key);
    await L.assertNoHScroll(page,'topic picker');
    await page.goto('file://'+L.ROOT+'/index.html#/home');
    await page.waitForSelector('.home');
  }
  assert.deepEqual(errors,[]);
  console.log('Search, links, reload and switching topics OK');
 } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
