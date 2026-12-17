import {test,expect} from '@playwright/test';
import path from 'path'

test('multiple file upload',async({page})=>{


await page.goto('https://www.leafground.com/file.xhtml');

let fileUploadReference = page.locator('input[type="file"][multiple]');

await fileUploadReference.setInputFiles([
    path.join('utils/images_01.jpg'),
    path.join('utils/images_02.jpg'),
  ]);

   const uploadedFiles = page.locator('.ui-fileupload-files .ui-fileupload-filename');
  await expect(uploadedFiles).toHaveText(['images_01.jpg', 'images_02.jpg']);

  await page.waitForTimeout(5000);



})
