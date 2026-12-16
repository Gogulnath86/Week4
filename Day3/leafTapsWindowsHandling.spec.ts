import {test,expect} from "@playwright/test";

test('leaftaps windows handling', async({page,context})=>{

await page.goto('https://leaftaps.com/opentaps/control/main');
await page.getByRole('textbox',{name:'Username'}).fill("demosalesmanager");
await page.getByRole('textbox',{name:'Password'}).fill("crmsfa");
await page.getByRole('button',{name:'Login'}).click();
await page.getByRole('link',{name:'CRM/SFA'}).click();
await page.getByRole('link',{name:'Leads'}).click();
await page.getByRole('link',{name:'Merge Leads'}).click();

let childWindowPromise1 =  context.waitForEvent('page')
await page.getByAltText("Lookup").first().click();
let childWindow1 = await childWindowPromise1;

await childWindow1.bringToFront();
await childWindow1.getByRole('link',{name:'10041'}).click();

let childWindowPromise2 = context.waitForEvent('page')
await page.getByAltText("Lookup").nth(1).click();
let childWindow2 =await childWindowPromise2;

await childWindow2.bringToFront();
await childWindow2.getByRole('link',{name:'10042'}).click();

page.on('dialog',async(alert)=>{
    console.log("the alert message",alert.message);
    
    await alert.accept();
})
await page.getByRole('link',{name:'Merge'}).nth(1).click();
await page.waitForLoadState("domcontentloaded");
await expect(page).toHaveTitle("View Lead | opentaps CRM");
await page.waitForTimeout(15000);
})
