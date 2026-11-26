# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: handleframes.spec.ts >> handleframes
- Location: tests/handleframes.spec.ts:3:1

# Error details

```
Error: page.goto: Test ended.
Call log:
  - navigating to "https://docs.oracle.com/javase/8/docs/api/", waiting until "load"

```

# Test source

```ts
  1  | const {test,expect} = require("@playwright/test")
  2  | 
  3  | test("handleframes", async ({page}) => {
  4  | 
> 5  |     await page.goto("https://docs.oracle.com/javase/8/docs/api/")
     |                ^ Error: page.goto: Test ended.
  6  |     const iframe = await page.frameLocator("//frame[@title='All Packages']")
  7  |     await iframe.locator("//a[text()='java.applet']").click()
  8  |     await page.pause()
  9  | 
  10 | })
```