const { test, expect } = require("@playwright/test");

class LogOutPage 
{
    constructor(page) 
    {
        this.page = page;
        this.manageoption = ('//button[@class="account"]')
        this.accountButton = ('//button[@class="account"]')
        this.logoutButton = ('//button[@type="submit"]')
    }
    async verifymanageoption()
    {
        await expect(this.page.locator(this.manageoption)).toBeVisible()
    }
    async logoutFromApp()
    {
        await this.page.click(this.accountButton)
        await this.page.click(this.logoutButton)
    }
}
module.exports = LogOutPage;