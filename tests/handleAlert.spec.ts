const { test, expect } = require('@playwright/test');

test('handleAlert', async ({ page }) => {

    await page.goto('https://the-internet.herokuapp.com/javascript_alerts');

        page.on('dialog', async (d) => {
            expect(d.type()).toContain('alert');
            expect(d.message()).toContain('I am a JS Alert');
            await d.accept();
        })
    await page.locator("//button[text()= 'Click for JS Alert']").click();
})

test('handleConfirm', async ({ page }) => {

    await page.goto('https://the-internet.herokuapp.com/javascript_alerts');

        page.on('dialog', async (d) => {
            expect(d.type()).toContain('confirm');
            expect(d.message()).toContain('I am a JS Confirm');
            await d.accept();
        })
    await page.locator("//button[text()= 'Click for JS Confirm']").click();
})

test('handlePrompt', async ({ page }) => {

    await page.goto('https://the-internet.herokuapp.com/javascript_alerts');

        page.on('dialog', async (d) => {
            expect(d.type()).toContain('prompt');
            expect(d.message()).toContain('I am a JS prompt');
            await d.accept("test");
        })
    await page.locator("//button[text()= 'Click for JS Prompt']").click();
    await page.waitForTimeout(2000);
})