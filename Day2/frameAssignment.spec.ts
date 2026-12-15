import {test,expect} from "@playwright/test";

test('frame assignment',async({page})=>{

await page.goto("https://leafground.com/frame.xhtml")

await page.frameLocator('//iframe[@src ="default.xhtml"]').locator('//button[text()="Click Me"]').click();

await expect(page.frameLocator('//iframe[@src ="default.xhtml"]').locator('//button[text() = "Hurray! You Clicked Me."]')).toHaveText("Hurray! You Clicked Me.");

const frames = page.frames();
console.log(frames.length);


await page.frameLocator('//iframe[@src ="page.xhtml"]').frameLocator('#frame2').locator('//button[text()="Click Me"]').click();
await expect(page.frameLocator('//iframe[@src ="page.xhtml"]').frameLocator('#frame2').locator('//button[text()="Hurray! You Clicked Me."]')).toHaveText("Hurray! You Clicked Me.");

await page.waitForTimeout(3000);
})
