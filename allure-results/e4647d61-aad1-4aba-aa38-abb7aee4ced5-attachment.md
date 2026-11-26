# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: login.spec.ts >> Data Driven Test >> Login with user 2 >> login
- Location: tests/login.spec.ts:9:13

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('//button[@class="account"]')

```

# Page snapshot

```yaml
- generic [ref=f2e1]:
  - navigation [ref=f2e2]:
    - text:      
    - generic [ref=f2e6]:
      - generic [ref=f2e7]:
        - link [ref=f2e8] [cursor=pointer]:
          - /url: /
          - img "Screener Logo" [ref=f2e9]
        - generic [ref=f2e10]:
          - link "Home" [ref=f2e11] [cursor=pointer]:
            - /url: /
          - link "Screens" [ref=f2e12] [cursor=pointer]:
            - /url: /explore/
          - button "Tools " [ref=f2e14] [cursor=pointer]:
            - text: Tools
            - generic [ref=f2e15]: 
      - generic [ref=f2e16]:
        - generic [ref=f2e18]:
          - generic: 
          - searchbox "Search for a company" [ref=f2e19]
        - generic [ref=f2e20]:
          - link " Login" [ref=f2e21] [cursor=pointer]:
            - /url: /login/?
            - generic [ref=f2e22]: 
            - text: Login
          - link "Get free account" [ref=f2e23] [cursor=pointer]:
            - /url: /register/?
  - main [ref=f2e24]:
    - generic [ref=f2e25]:
      - generic [ref=f2e26]:
        - generic [ref=f2e27]: Trusted by 1 crore+ investors
        - heading "Track 100s of companies" [level=1] [ref=f2e28]
        - paragraph [ref=f2e29]: Welcome back. Your watchlists, alerts and saved screens are waiting.
        - list [ref=f2e30]:
          - listitem [ref=f2e31]:
            - generic [ref=f2e32]: 
            - generic [ref=f2e33]:
              - strong [ref=f2e34]: Simplicity without noise
              - paragraph [ref=f2e35]: A carefully curated interface that brings everything to one place.
          - listitem [ref=f2e36]:
            - generic [ref=f2e37]: 
            - generic [ref=f2e38]:
              - strong [ref=f2e39]: Customise as you wish
              - paragraph [ref=f2e40]: Create screens and custom ratios. Screener remembers your preferences.
          - listitem [ref=f2e41]:
            - generic [ref=f2e42]: 
            - generic [ref=f2e43]:
              - strong [ref=f2e44]: AI summaries and powerful tools
              - paragraph [ref=f2e45]: Forecasts, filters and more to find what you want, easily.
        - paragraph [ref=f2e46]:
          - text: “I started investing at the age of 11. I was late!”
          - strong [ref=f2e47]: Warren Buffett
      - generic [ref=f2e48]:
        - heading "Log in to Screener" [level=2] [ref=f2e49]
        - paragraph [ref=f2e50]:
          - text: New to Screener?
          - link "Create a free account" [ref=f2e51] [cursor=pointer]:
            - /url: /register/
        - generic [ref=f2e52]:
          - link "Continue with Google" [ref=f2e53] [cursor=pointer]:
            - /url: /login/google/
          - link "Continue with Apple" [ref=f2e59] [cursor=pointer]:
            - /url: /login/apple/
        - generic [ref=f2e63]:
          - separator [ref=f2e64]
          - generic [ref=f2e65]: or
          - separator [ref=f2e66]
        - generic [ref=f2e67]:
          - list [ref=f2e69]:
            - listitem [ref=f2e70]: Please enter a correct email and password. Note that both fields may be case-sensitive.
          - generic [ref=f2e71]:
            - generic [ref=f2e72]: Email
            - textbox "Email" [active] [ref=f2e73]: ajeshpoke@gmail.com
          - generic [ref=f2e74]:
            - generic [ref=f2e75]: Password
            - textbox "Password" [ref=f2e76]
          - button "Log in" [ref=f2e77] [cursor=pointer]
          - paragraph [ref=f2e78]:
            - link "Forgot password?" [ref=f2e79] [cursor=pointer]:
              - /url: /password_reset/
  - text:     
```

# Test source

```ts
  1  | const { test, expect } = require("@playwright/test");
  2  | const testdata = require("../testdata.json")
  3  | test.describe("Data Driven Test", function ()
  4  | {
  5  |     for(const data of testdata)
  6  |     {
  7  |         test.describe(`Login with user ${data.id}`, function()
  8  |         {
  9  |             test('login', async ({page}) => { 
  10 |                 await page.goto('https://www.screener.in/')
  11 |            
  12 |                 await page.locator('a[class="button account"]').click()
  13 |             //await page.locator('//a[@class="button account"]').click()
  14 |             await page.locator("#id_username").fill(data.username)
  15 |             await page.locator("#id_password").fill(data.password)
  16 |             await page.locator('button[type="submit"]').click();
  17 |             await page.waitForTimeout(2000)
  18 |             //await expect(page.getByRole('//button[@class="account"]')).toBeVisible()
> 19 |             await page.locator('//button[@class="account"]').click()
     |                                                              ^ Error: locator.click: Test timeout of 30000ms exceeded.
  20 |             //await page.locator('//button[normalize-space()="Logout"]').click()
  21 |             await page.locator('//button[@type="submit"]').click()
  22 |             
  23 |             });
  24 |         })
  25 |     }
  26 |     
  27 | })
```