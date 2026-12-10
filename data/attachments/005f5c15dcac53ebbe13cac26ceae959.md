# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: regression/cart.spec.ts >> Order cases >> Download Invoice after purchase order
- Location: tests/regression/cart.spec.ts:73:7

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.fill: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByTestId('expiry-month')

```

# Page snapshot

```yaml
- generic [active] [ref=f44e1]:
  - banner [ref=f44e2]:
    - generic [ref=f44e5]:
      - link [ref=f44e8] [cursor=pointer]:
        - /url: /
        - img "Website for automation practice" [ref=f44e9]
      - list [ref=f44e12]:
        - listitem [ref=f44e13]:
          - link " Home" [ref=f44e14] [cursor=pointer]:
            - /url: /
            - generic [ref=f44e15]: 
            - text: Home
        - listitem [ref=f44e16]:
          - link " Products" [ref=f44e17] [cursor=pointer]:
            - /url: /products
            - generic [ref=f44e18]: 
            - text: Products
        - listitem [ref=f44e19]:
          - link " Cart" [ref=f44e20] [cursor=pointer]:
            - /url: /view_cart
            - generic [ref=f44e21]: 
            - text: Cart
        - listitem [ref=f44e22]:
          - link " Signup / Login" [ref=f44e23] [cursor=pointer]:
            - /url: /login
            - generic [ref=f44e24]: 
            - text: Signup / Login
        - listitem [ref=f44e25]:
          - link " Test Cases" [ref=f44e26] [cursor=pointer]:
            - /url: /test_cases
            - generic [ref=f44e27]: 
            - text: Test Cases
        - listitem [ref=f44e28]:
          - link " API Testing" [ref=f44e29] [cursor=pointer]:
            - /url: /api_list
            - generic [ref=f44e30]: 
            - text: API Testing
        - listitem [ref=f44e31]:
          - link " Video Tutorials" [ref=f44e32] [cursor=pointer]:
            - /url: https://www.youtube.com/c/AutomationExercise
            - generic [ref=f44e33]: 
            - text: Video Tutorials
        - listitem [ref=f44e34]:
          - link " Contact us" [ref=f44e35] [cursor=pointer]:
            - /url: /contact_us
            - generic [ref=f44e36]: 
            - text: Contact us
  - generic [ref=f44e38]:
    - list [ref=f44e40]:
      - listitem [ref=f44e41]:
        - link "Home" [ref=f44e42] [cursor=pointer]:
          - /url: /
      - listitem [ref=f44e43]: Payment
    - generic [ref=f44e44]:
      - insertion [ref=f44e46]
      - heading "Payment" [level=2] [ref=f44e48]
    - generic [ref=f44e52]:
      - generic:
        - generic [ref=f44e53]:
          - generic [ref=f44e54]: Name on Card
          - textbox [ref=f44e55]
        - generic [ref=f44e56]:
          - generic [ref=f44e57]: Card Number
          - textbox [ref=f44e58]
        - generic:
          - generic [ref=f44e59]:
            - generic [ref=f44e60]: CVC
            - textbox "ex. 311" [ref=f44e61]
          - generic [ref=f44e62]:
            - generic [ref=f44e63]: Expiration
            - textbox "MM" [ref=f44e64]
          - textbox "YYYY" [ref=f44e67]
        - button "Pay and Confirm Order" [ref=f44e69] [cursor=pointer]
  - contentinfo [ref=f44e71]:
    - generic [ref=f44e76]:
      - heading "Subscription" [level=2] [ref=f44e77]
      - generic [ref=f44e78]:
        - textbox "Your email address" [ref=f44e79]
        - button "" [ref=f44e80] [cursor=pointer]
        - paragraph [ref=f44e82]: Get the most recent updates from our site and be updated your self...
    - paragraph [ref=f44e86]: Copyright © 2021 All rights reserved
  - text: 
```

# Test source

```ts
  1  | import { Locator, Page } from "playwright/test";
  2  | import { BasePage } from "@pages";
  3  | import type { PaymentData } from "@testData";
  4  | 
  5  | export class PaymentPage extends BasePage {
  6  |   readonly nameOnCardInput: Locator;
  7  |   readonly cardNumberInput: Locator;
  8  |   readonly cvcInput: Locator;
  9  |   readonly expiryMonthInput: Locator;
  10 |   readonly expiryYearInput: Locator;
  11 |   readonly payBtn: Locator;
  12 |   readonly successAlert: Locator;
  13 | 
  14 |   constructor(page: Page) {
  15 |     super(page);
  16 |     this.nameOnCardInput = this.page.getByTestId('name-on-card');
  17 |     this.cardNumberInput = this.page.getByTestId('card-number');
  18 |     this.cvcInput = this.page.getByTestId('cvc');
  19 |     this.expiryMonthInput = this.page.getByTestId('expiry-month');
  20 |     this.expiryYearInput = this.page.getByTestId('expiry-year');
  21 |     this.payBtn = this.page.getByTestId('pay-button');
  22 |     this.successAlert = this.page.getByText('Your order has been placed successfully!');
  23 |   }
  24 | 
  25 |   async fillPaymentDetails(data: PaymentData) {
  26 |     await this.nameOnCardInput.fill(data.nameOnCard);
  27 |     await this.cardNumberInput.fill(data.cardNumber);
  28 |     await this.cvcInput.fill(data.cvv);
> 29 |     await this.expiryMonthInput.fill(data.expiryMonth);
     |                                 ^ Error: locator.fill: Test timeout of 30000ms exceeded.
  30 |     await this.expiryYearInput.fill(data.expiryYear);
  31 |   }
  32 | 
  33 |   async submitPayment() {
  34 |     await this.payBtn.click();
  35 |   }
  36 | }
  37 | 
```