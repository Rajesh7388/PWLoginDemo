const {test,expect} = require("@playwright/test")
test ("mousehover", async function ({page}){
    await page.goto('https://freelance-learn-automation.vercel.app/login')
    await page.getByPlaceholder('Enter Email').fill("admin@email.com")
    await page.getByPlaceholder('Enter Password').fill("admin@123")
    await page.getByRole("button", { name: "Sign in" }).click()
    await page.waitForTimeout(5000)
    await page.locator("div[class='nav-menu-item-manage'] span").hover()
    await page.locator("div[class='nav-menu-item-manage'] span").click()
    await page.locator("//a[normalize-space()='Manage Courses']").click()
    await page.waitForTimeout(5000)
    
})