const { test, expect } = require("@playwright/test");
const LoginPage = require("../pages/loginpage")
const LogOutPage = require("../pages/logoutpage")

test('LoginToApp using POM',async ({page}) => 
{
    await page.goto('https://www.screener.in/login/')
    const loginpage=new LoginPage(page)
    await loginpage.loginToApp()

    const logoutpage = new LogOutPage(page)
    await logoutpage.verifymanageoption()
    await logoutpage.logoutFromApp()
})