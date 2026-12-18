import {test,expect} from '@playwright/test';

test('Ordering in Service Now',async({page})=>{

await page.goto('https://dev522465.service-now.com/login.do?user_name=admin&sys_action=sysverb_login&user_password=kiTBahTF!%3D06');
await expect(page.getByAltText("ServiceNow Service Management")).toBeVisible();
await page.getByRole('menuitem',{name:'All'}).click();
await page.locator('a[data-id="e660172ac611227b00fa88fb47ae3fad"]>span>span.label').click();
const frame = page.frameLocator('#gsft_main');
await frame.getByRole('link', { name: 'Mobiles. Cell phones to meet your business needs.', exact: true }).click();
await frame.getByRole('link', { name: 'Apple iPhone 13 pro' }).click();
await frame.locator('//label[text()="No"]').click();
await frame
  .getByRole('combobox', { name: /Monthly data allowance/i })
  .selectOption('unlimited');
 await frame.getByRole('button',{name:'Order Now'}).click();
 await expect(
    frame.getByText('Thank you, your request has been submitted')
  ).toBeVisible();
 await page.screenshot({path:'order-confirmation.png',fullPage:true})
 await page.waitForTimeout(6000);
})
