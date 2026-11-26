const {test, expect} = require('@playwright/test');

test("dropdown", async function ({ page })
    {
        await page.goto('https://freelance-learn-automation.vercel.app/signup')
        await page.locator("select[name='state']").selectOption('Tamil Nadu')
        await expect(page.locator("select[name='state']")).toHaveValue('Tamil Nadu')
        const value = await page.locator("select[name='state']").inputValue()
        console.log(value)
        await page.locator("#hobbies").selectOption(['Playing', 'Dancing'])
        await page.waitForTimeout(5000)
    })
