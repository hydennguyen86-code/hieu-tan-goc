'use strict';
const L=require('./lib'),assert=require('node:assert/strict');
(async()=>{
  const {page,browser,errors}=await L.open({viewport:'phone'});
  try{
    await L.pickProfile(page,'p7');
    await page.evaluate(()=>location.hash='#/map/cross/7/s79');
    const panel=page.locator('[data-summary-map="s79"] .syn-lab');
    await panel.locator(':scope > summary').click({timeout:5000});
    const input=panel.locator('input');
    await panel.locator('.model-pin').click();
    for(let i=0;i<4;i++) await input.press('ArrowRight');
    assert.equal(await input.inputValue(),'120');
    assert.match(await panel.locator('.model-saved').textContent(),/15 phút/);
    assert.match(await panel.locator('.model-result').textContent(),/cùng lúc/);
    await panel.locator('.model-transfer summary').click();
    const opts=panel.locator('.model-transfer button');
    await opts.first().click();assert.match(await panel.locator('.model-feedback').textContent(),/Thử lại/);
    await opts.last().click();assert.match(await panel.locator('.model-feedback').textContent(),/9 phút/);
    for(const lang of ['vi','both','en']){
      await page.click('[data-lang-btn="'+lang+'"]');
      for(const [width,size] of [[390,100],[390,200],[768,100],[1280,100]]){
        await page.setViewportSize({width,height:900});
        await page.evaluate(s=>document.documentElement.style.fontSize=s+'%',size);
        await L.assertNoHScroll(page,lang+width+size);
        if(process.env.SHOTS && lang==='vi'&&size===100)await panel.locator('.model-card').screenshot({path:process.env.SHOTS+'/compare'+width+'.png'});
      }
    }
    await panel.locator('.model-reset').click();
    assert.equal(await input.inputValue(),'80');assert.deepEqual(errors,[]);
    console.log('keyboard pin 80 to 120, retry, 12 layouts, reset OK');
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
