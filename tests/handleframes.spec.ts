const {test,expect} = require("@playwright/test")

test("handleframes", async ({page}) => {

    await page.goto("https://docs.oracle.com/javase/8/docs/api/")
    const iframe = await page.frameLocator("//frame[@title='All Packages']")
    await iframe.locator("//a[text()='java.applet']").click()
    await page.pause()

})