'use strict';
module.exports = {
  'm10-classical-probability': async function(page) {
    const press = (role,v) => page.locator('.step-body[data-step="explore"] [data-widget] [data-role="'+role+'"] button[data-value="'+v+'"]').click();
    const keys = [[0,2,2,1,1,0],[2,0,0,1,1,2]];
    for (const g of [0,1]) {
      await press('mode',g);
      await press('case',5);
      await press('pick',(keys[g][5]+1)%3);
      for (let i=0;i<4;i++) {
        await press('case',i);
        await press('pick',keys[g][i]);
      }
      await page.waitForFunction(id=>document.querySelector('[data-task="'+id+'"]').checked,'m10cp-t'+(g+1));
    }
  }
};


