import {test} from "@playwright/test";

test('windows handling sequential',async({page,context})=>{

await page.goto("https://www.leafground.com/window.xhtml");
let mainpagetitle = await page.title();
console.log("the main page title is", mainpagetitle);
let childwindowpromise =  context.waitForEvent('page')
await page.getByText("Open",{exact:true}).click()
let childPage=await childwindowpromise;
let childpagetitle = await childPage.title();
console.log("the child page title is", childpagetitle);
await childPage.bringToFront();
await childPage.getByRole('textbox',{name:'E-mail Address'}).fill("gogul@gmail.com");
await childPage.getByRole('textbox',{name:'Message'}).fill("Playwright window handling");
})
