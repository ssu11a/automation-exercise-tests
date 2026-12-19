# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: regression/products.spec.ts >> Actions with products >> Search product
- Location: tests/regression/products.spec.ts:44:7

# Error details

```
Error: page.goto: NS_ERROR_NET_EMPTY_RESPONSE
Call log:
  - navigating to "https://automationexercise.com/", waiting until "load"

```

```
Test timeout of 30000ms exceeded while running "beforeEach" hook.
```

```
Error: locator.click: Test ended.
Call log:
  - waiting for locator('.navbar-nav').getByRole('link', { name: 'Products' })

```

# Page snapshot

```yaml
- article [ref=e3]:
  - generic [ref=e6]:
    - heading "Looks like there’s a problem with this site" [level=1] [ref=e7]
    - paragraph [ref=e8]:
      - text: The server at
      - strong [ref=e9]: automationexercise.com
      - text: "sent back an error: 403 Forbidden"
    - generic [ref=e10]:
      - heading "What can you do about it?" [level=3] [ref=e11]
      - list [ref=e12]:
        - listitem [ref=e13]: Check to make sure you’ve typed the website address correctly.
        - listitem [ref=e14]: The site could be temporarily unavailable or too busy. Try again in a few moments.
    - button [ref=e17]
```

# Test source

```ts
  1  | import { Locator, Page } from "playwright";
  2  | 
  3  | const NAV_BAR_LABELS = {
  4  |     home: 'Home',
  5  |     products: 'Products',
  6  |     cart: 'Cart',
  7  |     login: 'Signup / Login',
  8  |     testCases: 'Test Cases',
  9  |     logout: 'Logout',
  10 |     deleteAccount: 'Delete Account',
  11 |     contactUs: 'Contact Us'
  12 | } as const;
  13 | 
  14 | type NavBarOption = keyof typeof NAV_BAR_LABELS;
  15 | 
  16 | export class BasePage {
  17 |   readonly page: Page;
  18 |   readonly logo: Locator;
  19 |   readonly navBar: Locator;
  20 |   readonly subscribeTitle: Locator;
  21 |   readonly subscribeInput: Locator;
  22 |   readonly subscribeBtn: Locator;
  23 |   readonly successSubscribeSpan: Locator;
  24 | 
  25 |   constructor(page: Page) {
  26 |     this.page = page;
  27 |     this.logo = this.page.locator('.logo');
  28 |     this.navBar = this.page.locator('.navbar-nav');
  29 |     this.subscribeTitle = this.page.locator('#footer').getByRole('heading', { name: 'Subscription' });
  30 |     this.subscribeInput = this.page.locator('#footer').locator('#susbscribe_email');
  31 |     this.subscribeBtn = this.page.locator('#footer').locator('#subscribe');
  32 |     this.successSubscribeSpan = this.page.locator('#footer').getByText('You have been successfully subscribed!');
  33 |   }
  34 | 
  35 |   async openNavBarOption(option: NavBarOption) {
  36 |     await this.navBar.getByRole('link', {
  37 |       name: NAV_BAR_LABELS[option]
> 38 |     }).click();
     |        ^ Error: locator.click: Test ended.
  39 |     await this.page.waitForLoadState('domcontentloaded');
  40 |   }
  41 | 
  42 |   async subscribe(email: string) {
  43 |     await this.subscribeInput.fill(email);
  44 |     await this.subscribeBtn.click();
  45 |   }
  46 | }
  47 | 
```