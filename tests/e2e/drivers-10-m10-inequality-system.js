'use strict';
const answers = [[2,0,0,1,1,2],[0,2,2,1,1,0]];
module.exports = {
  'm10-inequality-system': async function (page) {
    const press = (role,v) => page.locator('.step-body[data-step="explore"] [data-widget] [data-role="'+role+'"] button[data-value="'+v+'"]').click();
    for (const g of [0,1]) {
      await press('mode',g);
      await press('case',5);
      await press('pick',(answers[g][5]+1)%3);
      for (const i of [0,5,1,2]) {
        await press('case',i);
        await press('pick',answers[g][i]);
      }
      await page.waitForFunction(id=>document.querySelector('[data-task="'+id+'"]').checked,'m10ls-t'+(g+1),{timeout:8000});
    }
  }
};
