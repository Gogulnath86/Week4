import {test,expect} from "@playwright/test"

test.use({
        storageState:"utils/sflogin.json"
    })

test('salesforce file upload',async({page})=>{
await page.goto("https://orgfarm-321b6914ce-dev-ed.develop.lightning.force.com/lightning/page/home");
await page.getByTitle("App Launcher").click();
await page.getByLabel("View All Applications").click({delay:3000});
await page.waitForLoadState("domcontentloaded");
await page.locator('//p[text() = "Accounts"]').click();
await page.locator ('//div[@title="New"]').click();
await page.getByRole('textbox',{name:'Account Name'}).fill("account name");
await page.getByRole('combobox',{name:'Rating'}).click();
await page.getByRole('option',{name:'Warm'}).click();
await page.getByRole('combobox',{name:'Type'}).click();
await page.getByRole('option',{name:'Prospect'}).click();
await page.getByRole('combobox',{name:'Industry'}).click();
await page.getByRole('option',{name:'Banking'}).click();
await page.getByRole('combobox',{name:'Ownership'}).click();
await page.getByRole('option',{name:'Public'}).click();
await page.getByRole('button',{name:'Save', exact: true}).click();
await expect(page.getByText("Account Name", {exact: true})).toBeVisible();


let fileuploadpromise = page.waitForEvent('filechooser')
await page.waitForLoadState("domcontentloaded");
let fupl =  page.getByRole('button', { name: 'Upload Files', exact: true });
await fupl.scrollIntoViewIfNeeded();
await fupl.click();
let fpromise = await fileuploadpromise;
await fpromise.setFiles('utils/images_01.jpg');
await page.getByRole('button', { name: 'Done' }).click();
await expect(page.getByRole('button', { name: /images_01/ })).toBeVisible();
await expect(page.getByText('1 file was added to the Account.')).toBeVisible();
await page.waitForTimeout(5000);
})
