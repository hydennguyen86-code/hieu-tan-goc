/* m8-word-problems: tap a chip, then tap a q cell (no drag), on a phone and a desktop: "fill" is ticked.
 * Before the fix a tap never selected a chip and swallowed the next tap.  node tests/e2e/m8-word-problems-tap.js */
'use strict';
const L=require('./lib');
(async()=>{for (const vp of ['phone','desktop']) {const {browser,page,errors}=await L.open({viewport:vp});await L.pickProfile(page,'p7');await page.evaluate(()=>{KL.store.active().unlockAll=true;KL.store.save();});
await page.goto('file://'+require('path').join(L.ROOT,'index.html')+'#/lesson/m8-word-problems/hook');await L.waitStep(page,'hook');await page.click('.step-body[data-step="hook"] .opt[data-opt="0"]');await L.next(page);await L.waitStep(page,'explore');
const svg=page.locator('.step-body[data-step="explore"] svg[viewBox="0 0 400 336"]').first();await svg.evaluate(s=>s.scrollIntoView({block:"center"}));/* centred: the bottom tab bar (narrow, non-touch) must not cover the cells */
const vCar=+(await page.locator('.step-body[data-step="explore"] input.wk-range').nth(1).inputValue());
const placed=[];
for (const want of ['bike','car']) {
 const g=await page.evaluate((a)=>{const m=KL.widgets['m8-word-problems/table-lab'].model;const left=m.tray(1,a.vCar).filter(e=>!a.placed.includes(e.id));return {chips:m.chipBoxes(left),slots:m.slots()};},{vCar,placed});
 const c=g.chips.find(r=>r.id===want), s=g.slots.find(r=>r.name===want);
 const box=await svg.boundingBox(); const k=box.width/400;
 const at=(x,y)=>({x:box.x+x*k,y:box.y+y*k});
 const a=at(c.x+c.w/2,c.y+c.h/2), b=at(s.x+s.w/2,s.y+s.h/2);
 await page.mouse.click(a.x,a.y); await page.mouse.click(b.x,b.y);
 placed.push(want);
}
await page.waitForTimeout(300);
const ok = await page.locator('[data-task="fill"]').isChecked(); if (!ok || errors.length) throw new Error(vp + ': fill by tap ' + ok + ' ' + errors.join(' | ')); console.log(vp + ': tap chip, tap cell -> fill ticked');await browser.close();}})().catch(e=>{console.error(String(e).slice(0,500));process.exit(1)});
