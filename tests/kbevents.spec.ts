const {test, expect} = require('@playwright/test');
test('kbevents', async function ({ page }) {

    await page.goto('https://www.google.com/');
    await page.locator("textarea[name='q']").fill("playwright");
    await page.waitForTimeout(3000);
    await page.keyboard.press("Enter");
    await page.waitForTimeout(3000);
})