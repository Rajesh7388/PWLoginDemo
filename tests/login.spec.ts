const { test, expect } = require("@playwright/test");
const testdata = require("../testdata.json")
test.describe("Data Driven Test", function ()
{
    for(const data of testdata)
    {
        test.describe(`Login with user ${data.id}`, function()
        {
            test('login', async ({page}) => { 
                await page.goto('https://www.screener.in/')
           
                await page.locator('a[class="button account"]').click()
            //await page.locator('//a[@class="button account"]').click()
            await page.locator("#id_username").fill(data.username)
            await page.locator("#id_password").fill(data.password)
            await page.locator('button[type="submit"]').click();
            await page.waitForTimeout(2000)
            //await expect(page.getByRole('//button[@class="account"]')).toBeVisible()
            await page.locator('//button[@class="account"]').click()
            //await page.locator('//button[normalize-space()="Logout"]').click()
            await page.locator('//button[@type="submit"]').click()
            
            });
        })
    }
    
})