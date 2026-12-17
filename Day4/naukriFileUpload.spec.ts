import {test,expect} from '@playwright/test';

test('naukri file upload', async({page})=>{

await page.goto('https://www.naukri.com/registration/createAccount');
await page.getByRole('radio',{name:"I'm experienced.   I have work experience (excluding internships)"}).click();
let uploadPromise = page.waitForEvent('filechooser')
await page.locator('.uploadResume.resman-btn-primary.resman-btn-small').click();
let fupload = await uploadPromise;
fupload.setFiles('utils/Gogul_Sr_Test_Engg_Resume.docx');
await page.waitForTimeout(5000);

})
