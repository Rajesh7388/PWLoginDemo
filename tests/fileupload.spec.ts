const {test, expect} = require('@playwright/test');
test('fileupload', async function ({ page }) {
    await page.goto('https://the-internet.herokuapp.com/upload');
    //await expect(page).toHaveTitle('The Internet'); 
    await page.locator("#file-upload").setInputFiles("/home/vaithi/Downloads/test1");
    await page.waitForTimeout(3000);
    await page.locator("#file-submit").click();
    await page.waitForTimeout(3000);
    await expect(page.locator("h3")).toHaveText("File Uploaded!");
    await page.waitForTimeout(3000);
})