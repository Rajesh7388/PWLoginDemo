# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: loginapp.spec.ts >> LoginToApp using POM
- Location: tests/loginapp.spec.ts:4:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: page.fill: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('#username')

```

# Page snapshot

```yaml
- generic [ref=e1]:
  - navigation [ref=e2]:
    - text:      
    - generic [ref=e6]:
      - generic [ref=e7]:
        - link [ref=e8] [cursor=pointer]:
          - /url: /
          - img "Screener Logo" [ref=e9]
        - generic [ref=e10]:
          - link "Home" [ref=e11] [cursor=pointer]:
            - /url: /
          - link "Screens" [ref=e12] [cursor=pointer]:
            - /url: /explore/
          - button "Tools " [ref=e14] [cursor=pointer]:
            - text: Tools
            - generic [ref=e15]: 
      - generic [ref=e16]:
        - generic [ref=e18]:
          - generic: 
          - searchbox "Search for a company" [ref=e19]
        - generic [ref=e20]:
          - link " Login" [ref=e21] [cursor=pointer]:
            - /url: /login/?
            - generic [ref=e22]: 
            - text: Login
          - link "Get free account" [ref=e23] [cursor=pointer]:
            - /url: /register/?
  - main [ref=e24]:
    - generic [ref=e25]:
      - generic [ref=e26]:
        - generic [ref=e27]: Trusted by 1 crore+ investors
        - heading "Track 100s of companies" [level=1] [ref=e28]
        - paragraph [ref=e29]: Welcome back. Your watchlists, alerts and saved screens are waiting.
        - list [ref=e30]:
          - listitem [ref=e31]:
            - generic [ref=e32]: 
            - generic [ref=e33]:
              - strong [ref=e34]: Simplicity without noise
              - paragraph [ref=e35]: A carefully curated interface that brings everything to one place.
          - listitem [ref=e36]:
            - generic [ref=e37]: 
            - generic [ref=e38]:
              - strong [ref=e39]: Customise as you wish
              - paragraph [ref=e40]: Create screens and custom ratios. Screener remembers your preferences.
          - listitem [ref=e41]:
            - generic [ref=e42]: 
            - generic [ref=e43]:
              - strong [ref=e44]: AI summaries and powerful tools
              - paragraph [ref=e45]: Forecasts, filters and more to find what you want, easily.
        - paragraph [ref=e46]:
          - text: “I started investing at the age of 11. I was late!”
          - strong [ref=e47]: Warren Buffett
      - generic [ref=e48]:
        - heading "Log in to Screener" [level=2] [ref=e49]
        - paragraph [ref=e50]:
          - text: New to Screener?
          - link "Create a free account" [ref=e51] [cursor=pointer]:
            - /url: /register/
        - generic [ref=e52]:
          - link "Continue with Google" [ref=e53] [cursor=pointer]:
            - /url: /login/google/
          - link "Continue with Apple" [ref=e59] [cursor=pointer]:
            - /url: /login/apple/
        - generic [ref=e63]:
          - separator [ref=e64]
          - generic [ref=e65]: or
          - separator [ref=e66]
        - generic [ref=e67]:
          - generic [ref=e68]:
            - generic [ref=e69]: Email
            - textbox "Email" [active] [ref=e70]
          - generic [ref=e71]:
            - generic [ref=e72]: Password
            - textbox "Password" [ref=e73]
          - button "Log in" [ref=e74] [cursor=pointer]
          - paragraph [ref=e75]:
            - link "Forgot password?" [ref=e76] [cursor=pointer]:
              - /url: /password_reset/
  - text:     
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
     |                         ^ Error: page.fill: Test timeout of 30000ms exceeded.
  13 |         await this.page.fill(this.password,"Wolfsrain#12")
  14 |         await this.page.click(this.loginbutton)
  15 |     }
  16 | }
  17 | 
  18 | module.exports = LoginPage;
  19 | 
```