import {test,expect} from '@playwright/test';

test.use({
        storageState:"utils/sflogin.json"
    })

test('salesforce marketing', async({page})=>{

    await page.goto("https://orgfarm-321b6914ce-dev-ed.develop.lightning.force.com/lightning/page/home");
    await page.getByTitle("App Launcher").click();
    await page.getByLabel("View All Applications").click({delay:3000});
    await expect(page.getByRole("heading",{name:"App Launcher"})).toBeVisible();
    await page.getByRole('combobox',{name:'Search apps or items...'}).fill("Marketing");
    await page.locator('//p[@class="slds-truncate"]/mark').click();
    await page.getByRole('link',{name:'Leads'}).click();
    await page.getByRole('button',{name:'New'}).click();
    await page.getByRole('combobox',{name:'Salutation'}).click();
    await page.getByRole('option',{name:'Mr.'}).click();
    await page.getByRole('textbox',{name:'Last Name'}).fill("Gogul");
    await page.getByRole('textbox',{name:'Company'}).fill("TestLeaf");
    await page.getByRole('combobox',{name:'Lead Status'}).click({delay:2000});
    await page.getByRole('option',{name:'Open - Not Contacted'}).click();
    await page.getByRole('button',{name:'Save',exact:true}).click();
    let titletext = await page.locator('//lightning-formatted-name[@slot="primaryField"]').innerText();
    expect(titletext).toBe('Mr. Gogul');
    await page.locator('//span[text() = "Show more actions"]').click();
    await page.locator('//span[text() = "Convert"]').click();
    await page.getByRole('button', { name: 'TestLeaf-' }).click();
    await page.getByRole('textbox').last().fill('Opportunity');
    await page.locator('//button[text()="Convert"]').click();
    await page.getByRole('button',{name:'Go to Leads'}).click();
    await page.locator('//span[text()="Opportunities"]').click();
    await page.getByRole('searchbox',{name:'Search this list...'}).fill("Opportunity");
    await page.locator('//span[text()="Opportunity"]').first().click();
    await page.waitForTimeout(5000);
})
