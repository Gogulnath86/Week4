import {test,expect} from '@playwright/test';

test('iframe validation', async({page})=>{

await page.goto("https://www.w3schools.com/js/tryit.asp?filename=tryjs_confirm");

page.on('dialog',async(alert)=>{
    let alertType  = alert.type();
    console.log(alertType);

    await alert.accept();
    
})

await page.frameLocator("//iframe[@name= 'iframeResult']").locator("//button[text() = 'Try it']").click();

console.log(await page.frameLocator("//iframe[@name= 'iframeResult']").locator("//p[text() ='You pressed OK!']").innerText());
await page.waitForTimeout(3000);
})
