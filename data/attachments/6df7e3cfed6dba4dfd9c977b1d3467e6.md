# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: regression/products.spec.ts >> Actions with products >> Search Products and Verify Cart After Login
- Location: tests/regression/products.spec.ts:96:7

# Error details

```
Test timeout of 90000ms exceeded.
```

```
SyntaxError: Unexpected token '<', "<html><hea"... is not valid JSON
```

```
Error: locator.click: Test timeout of 90000ms exceeded.
Call log:
  - waiting for locator('.modal-content').getByRole('button', { name: 'Continue Shopping' })

```

# Page snapshot

```yaml
- generic [active] [ref=f14e1]:
  - banner [ref=f14e2]:
    - generic [ref=f14e5]:
      - link [ref=f14e8] [cursor=pointer]:
        - /url: /
        - img "Website for automation practice" [ref=f14e9]
      - list [ref=f14e12]:
        - listitem [ref=f14e13]:
          - link " Home" [ref=f14e14] [cursor=pointer]:
            - /url: /
            - generic [ref=f14e15]: 
            - text: Home
        - listitem [ref=f14e16]:
          - link " Products" [ref=f14e17] [cursor=pointer]:
            - /url: /products
            - generic [ref=f14e18]: 
            - text: Products
        - listitem [ref=f14e19]:
          - link " Cart" [ref=f14e20] [cursor=pointer]:
            - /url: /view_cart
            - generic [ref=f14e21]: 
            - text: Cart
        - listitem [ref=f14e22]:
          - link " Signup / Login" [ref=f14e23] [cursor=pointer]:
            - /url: /login
            - generic [ref=f14e24]: 
            - text: Signup / Login
        - listitem [ref=f14e25]:
          - link " Test Cases" [ref=f14e26] [cursor=pointer]:
            - /url: /test_cases
            - generic [ref=f14e27]: 
            - text: Test Cases
        - listitem [ref=f14e28]:
          - link " API Testing" [ref=f14e29] [cursor=pointer]:
            - /url: /api_list
            - generic [ref=f14e30]: 
            - text: API Testing
        - listitem [ref=f14e31]:
          - link " Video Tutorials" [ref=f14e32] [cursor=pointer]:
            - /url: https://www.youtube.com/c/AutomationExercise
            - generic [ref=f14e33]: 
            - text: Video Tutorials
        - listitem [ref=f14e34]:
          - link " Contact us" [ref=f14e35] [cursor=pointer]:
            - /url: /contact_us
            - generic [ref=f14e36]: 
            - text: Contact us
  - generic [ref=f14e38]:
    - img "Website for practice" [ref=f14e39]
    - textbox "Search Product" [ref=f14e40]: T-shirt
    - button "" [ref=f14e41] [cursor=pointer]
  - generic [ref=f14e45]:
    - generic [ref=f14e47]:
      - heading "Category" [level=2] [ref=f14e48]
      - generic [ref=f14e49]:
        - generic [ref=f14e51]:
          - insertion [ref=f14e53]
          - heading [level=4] [ref=f14e55]:
            - link " Women" [ref=f14e56] [cursor=pointer]:
              - /url: "#Women"
              - generic [ref=f14e57]: 
              - text: Women
        - heading [level=4] [ref=f14e61]:
          - link " Men" [ref=f14e62] [cursor=pointer]:
            - /url: "#Men"
            - generic [ref=f14e63]: 
            - text: Men
        - heading [level=4] [ref=f14e67]:
          - link " Kids" [ref=f14e68] [cursor=pointer]:
            - /url: "#Kids"
            - generic [ref=f14e69]: 
            - text: Kids
      - generic [ref=f14e71]:
        - heading "Brands" [level=2] [ref=f14e72]
        - list [ref=f14e74]:
          - listitem [ref=f14e75]:
            - link "(6) Polo" [ref=f14e76] [cursor=pointer]:
              - /url: /brand_products/Polo
              - generic [ref=f14e77]: (6)
              - text: Polo
          - listitem [ref=f14e78]:
            - link "(5) H&M" [ref=f14e79] [cursor=pointer]:
              - /url: /brand_products/H&M
              - generic [ref=f14e80]: (5)
              - text: H&M
          - listitem [ref=f14e81]:
            - link "(5) Madame" [ref=f14e82] [cursor=pointer]:
              - /url: /brand_products/Madame
              - generic [ref=f14e83]: (5)
              - text: Madame
          - listitem [ref=f14e84]:
            - link "(3) Mast & Harbour" [ref=f14e85] [cursor=pointer]:
              - /url: /brand_products/Mast & Harbour
              - generic [ref=f14e86]: (3)
              - text: Mast & Harbour
          - listitem [ref=f14e87]:
            - link "(4) Babyhug" [ref=f14e88] [cursor=pointer]:
              - /url: /brand_products/Babyhug
              - generic [ref=f14e89]: (4)
              - text: Babyhug
          - listitem [ref=f14e90]:
            - link "(3) Allen Solly Junior" [ref=f14e91] [cursor=pointer]:
              - /url: /brand_products/Allen Solly Junior
              - generic [ref=f14e92]: (3)
              - text: Allen Solly Junior
          - listitem [ref=f14e93]:
            - link "(3) Kookie Kids" [ref=f14e94] [cursor=pointer]:
              - /url: /brand_products/Kookie Kids
              - generic [ref=f14e95]: (3)
              - text: Kookie Kids
          - listitem [ref=f14e96]:
            - link "(5) Biba" [ref=f14e97] [cursor=pointer]:
              - /url: /brand_products/Biba
              - generic [ref=f14e98]: (5)
              - text: Biba
    - generic [ref=f14e100]:
      - heading "Searched Products" [level=2] [ref=f14e101]
      - generic [ref=f14e103]:
        - generic [ref=f14e104]:
          - generic [ref=f14e105]:
            - img "ecommerce website products" [ref=f14e106]
            - heading "Rs. 1299" [level=2] [ref=f14e107]
            - paragraph [ref=f14e108]:
              - link "Pure Cotton V-Neck T-Shirt" [ref=f14e109] [cursor=pointer]:
                - /url: "#"
            - generic [ref=f14e112] [cursor=pointer]:
              - generic [ref=f14e113]: 
              - text: Add to cart
          - generic [ref=f14e115]:
            - heading "Rs. 1299" [level=2] [ref=f14e116]
            - paragraph [ref=f14e117]: Pure Cotton V-Neck T-Shirt
            - generic [ref=f14e118] [cursor=pointer]:
              - generic [ref=f14e119]: 
              - text: Add to cart
        - list [ref=f14e121]:
          - listitem [ref=f14e122]:
            - link " View Product" [ref=f14e123] [cursor=pointer]:
              - /url: /product_details/28
              - generic [ref=f14e124]: 
              - text: View Product
      - generic [ref=f14e126]:
        - generic [ref=f14e127]:
          - generic [ref=f14e128]:
            - img "ecommerce website products" [ref=f14e129]
            - heading "Rs. 1000" [level=2] [ref=f14e130]
            - paragraph [ref=f14e131]:
              - text: Green Side Placket Detail
              - link "T-Shirt" [ref=f14e132] [cursor=pointer]:
                - /url: "#"
            - generic [ref=f14e135] [cursor=pointer]:
              - generic [ref=f14e136]: 
              - text: Add to cart
          - generic [ref=f14e137]:
            - heading "Rs. 1000" [level=2] [ref=f14e138]
            - paragraph [ref=f14e139]: Green Side Placket Detail T-Shirt
            - generic [ref=f14e140] [cursor=pointer]:
              - generic [ref=f14e141]: 
              - text: Add to cart
        - list [ref=f14e143]:
          - listitem [ref=f14e144]:
            - link " View Product" [ref=f14e145] [cursor=pointer]:
              - /url: /product_details/29
              - generic [ref=f14e146]: 
              - text: View Product
      - generic [ref=f14e148]:
        - generic [ref=f14e149]:
          - generic [ref=f14e150]:
            - img "ecommerce website products" [ref=f14e151]
            - heading "Rs. 1500" [level=2] [ref=f14e152]
            - paragraph [ref=f14e153]:
              - link "Premium Polo T-Shirts" [ref=f14e154] [cursor=pointer]:
                - /url: "#"
              - link "Men's T-Shirts" [ref=f14e157] [cursor=pointer]
            - generic [ref=f14e161] [cursor=pointer]:
              - generic [ref=f14e162]: 
              - text: Add to cart
          - generic [ref=f14e163]:
            - heading "Rs. 1500" [level=2] [ref=f14e164]
            - paragraph [ref=f14e165]: Premium Polo T-Shirts
            - generic [ref=f14e166] [cursor=pointer]:
              - generic [ref=f14e167]: 
              - text: Add to cart
        - list [ref=f14e169]:
          - listitem [ref=f14e170]:
            - link " View Product" [ref=f14e171] [cursor=pointer]:
              - /url: /product_details/30
              - generic [ref=f14e172]: 
              - text: View Product
  - insertion [ref=f14e174]
  - contentinfo [ref=f14e176]:
    - generic [ref=f14e181]:
      - heading "Subscription" [level=2] [ref=f14e182]
      - generic [ref=f14e183]:
        - textbox "Your email address" [ref=f14e184]
        - button "" [ref=f14e185] [cursor=pointer]
        - paragraph [ref=f14e187]: Get the most recent updates from our site and be updated your self...
    - paragraph [ref=f14e191]: Copyright © 2021 All rights reserved
  - link "" [ref=f14e192] [cursor=pointer]:
    - /url: "#top"
```

# Test source

```ts
  1  | import { Locator, Page } from 'playwright';
  2  | 
  3  | export class AddToCartModalComponent {
  4  |   private readonly modal: Locator;
  5  |   private readonly viewCartBtn: Locator;
  6  |   private readonly continueShoppingBtn: Locator;
  7  | 
  8  |   constructor(page: Page) {
  9  |     this.modal = page.locator('.modal-content');
  10 |     this.viewCartBtn = this.modal.getByRole('link', { name: 'View Cart' });
  11 |     this.continueShoppingBtn = this.modal.getByRole('button', {
  12 |       name: 'Continue Shopping'
  13 |     });
  14 |   }
  15 | 
  16 |   async viewCart() {
  17 |     await this.viewCartBtn.click();
  18 |     await this.modal.page().waitForLoadState('load');
  19 |   }
  20 | 
  21 |   async continueShopping() {
> 22 |     await this.continueShoppingBtn.click();
     |                                    ^ Error: locator.click: Test timeout of 90000ms exceeded.
  23 |   }
  24 | }
  25 | 
```