# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: loginapp.spec.ts >> LoginToApp using POM
- Location: tests/loginapp.spec.ts:4:1

# Error details

```
Error: page.fill: Target page, context or browser has been closed
Call log:
  - waiting for locator('#username')

```

# Test source

```ts
  1  | class LoginPage
  2  | {
  3  |     constructor(page) 
  4  |     {
  5  |        this.page = page 
  6  |        this.username = "#username"
  7  |        this.password = "#password"
  8  |        this.loginbutton = ('button[type="submit"]')
  9  |     }
  10 |     async loginToApp()
  11 |     {
> 12 |         await this.page.fill(this.username,"alchemist7388@gmail.com")
     |                         ^ Error: page.fill: Target page, context or browser has been closed
  13 |         await this.page.fill(this.password,"Wolfsrain#12")
  14 |         await this.page.click(this.loginbutton)
  15 |     }
  16 | }
  17 | 
  18 | module.exports = LoginPage;
  19 | 
```