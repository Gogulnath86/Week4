import {test,expect} from '@playwright/test';

test('validate the modal alert', async({page})=>{
await page.goto("https://www.leafground.com/alert.xhtml");

page.on('dialog',async(alert)=>{

let alertType = alert.type();
console.log(alertType);

let alertMessage = alert.message();
console.log(alertMessage);

if(alertType==="prompt")
{
await alert.accept("Playwright");
}


})

await page.waitForTimeout(5000);
await page.locator('(//span[text() = "Show"])[5]').click();



});
