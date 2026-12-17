# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: regression/products.spec.ts >> Actions with products >> Add review on product
- Location: tests/regression/products.spec.ts:157:7

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByText('Write Your Review')
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for getByText('Write Your Review')

```

```yaml
- banner:
  - link "Website for automation practice":
    - /url: /
    - img "Website for automation practice"
  - list:
    - listitem:
      - link " Home":
        - /url: /
    - listitem:
      - link " Products":
        - /url: /products
    - listitem:
      - link " Cart":
        - /url: /view_cart
    - listitem:
      - link " Signup / Login":
        - /url: /login
    - listitem:
      - link " Test Cases":
        - /url: /test_cases
    - listitem:
      - link " API Testing":
        - /url: /api_list
    - listitem:
      - link " Video Tutorials":
        - /url: https://www.youtube.com/c/AutomationExercise
    - listitem:
      - link " Contact us":
        - /url: /contact_us
- img "Website for practice"
- textbox "Search Product"
- button ""
- heading "Category" [level=2]
- heading " Women" [level=4]:
  - link " Women":
    - /url: "#Women"
- heading " Men" [level=4]:
  - link " Men":
    - /url: "#Men"
- heading " Kids" [level=4]:
  - link " Kids":
    - /url: "#Kids"
- heading "Brands" [level=2]
- list:
  - listitem:
    - link "(6) Polo":
      - /url: /brand_products/Polo
  - listitem:
    - link "(5) H&M":
      - /url: /brand_products/H&M
  - listitem:
    - link "(5) Madame":
      - /url: /brand_products/Madame
  - listitem:
    - link "(3) Mast & Harbour":
      - /url: /brand_products/Mast & Harbour
  - listitem:
    - link "(4) Babyhug":
      - /url: /brand_products/Babyhug
  - listitem:
    - link "(3) Allen Solly Junior":
      - /url: /brand_products/Allen Solly Junior
  - listitem:
    - link "(3) Kookie Kids":
      - /url: /brand_products/Kookie Kids
  - listitem:
    - link "(5) Biba":
      - /url: /brand_products/Biba
- heading "All Products" [level=2]
- img "ecommerce website products"
- heading "Rs. 500" [level=2]
- paragraph: Blue Top
- text:  Add to cart
- heading "Rs. 500" [level=2]
- paragraph: Blue Top
- text:  Add to cart
- list:
  - listitem:
    - link " View Product":
      - /url: /product_details/1
- img "ecommerce website products"
- heading "Rs. 400" [level=2]
- paragraph:
  - text: Men
  - link "Tshirt":
    - /url: "#"
    - img
    - text: Tshirt
  - link "T-shirt designs":
    - img
    - text: T-shirt designs
- text:  Add to cart
- heading "Rs. 400" [level=2]
- paragraph: Men Tshirt
- text:  Add to cart
- list:
  - listitem:
    - link " View Product":
      - /url: /product_details/2
- img "ecommerce website products"
- heading "Rs. 1000" [level=2]
- paragraph: Sleeveless Dress
- text:  Add to cart
- heading "Rs. 1000" [level=2]
- paragraph: Sleeveless Dress
- text:  Add to cart
- list:
  - listitem:
    - link " View Product":
      - /url: /product_details/3
- img "ecommerce website products"
- heading "Rs. 1500" [level=2]
- paragraph:
  - text: Stylish Dress
  - link "Online clothing store":
    - img
    - text: Online clothing store
- text:  Add to cart
- heading "Rs. 1500" [level=2]
- paragraph: Stylish Dress
- text:  Add to cart
- list:
  - listitem:
    - link " View Product":
      - /url: /product_details/4
- img "ecommerce website products"
- heading "Rs. 600" [level=2]
- paragraph: Winter Top
- text:  Add to cart
- heading "Rs. 600" [level=2]
- paragraph: Winter Top
- text:  Add to cart
- list:
  - listitem:
    - link " View Product":
      - /url: /product_details/5
- img "ecommerce website products"
- heading "Rs. 400" [level=2]
- paragraph: Summer White Top
- text:  Add to cart
- heading "Rs. 400" [level=2]
- paragraph: Summer White Top
- text:  Add to cart
- list:
  - listitem:
    - link " View Product":
      - /url: /product_details/6
- img "ecommerce website products"
- heading "Rs. 1000" [level=2]
- paragraph:
  - text: Madame Top For Women
  - link "Support Causes":
    - img
    - text: Support Causes
- text:  Add to cart
- heading "Rs. 1000" [level=2]
- paragraph: Madame Top For Women
- text:  Add to cart
- list:
  - listitem:
    - link " View Product":
      - /url: /product_details/7
- img "ecommerce website products"
- heading "Rs. 700" [level=2]
- paragraph: Fancy Green Top
- text:  Add to cart
- heading "Rs. 700" [level=2]
- paragraph: Fancy Green Top
- text:  Add to cart
- list:
  - listitem:
    - link " View Product":
      - /url: /product_details/8
- img "ecommerce website products"
- heading "Rs. 499" [level=2]
- paragraph:
  - text: Sleeves Printed Top - White
  - link "Sleeveless tops":
    - img
    - text: Sleeveless tops
- text:  Add to cart
- heading "Rs. 499" [level=2]
- paragraph: Sleeves Printed Top - White
- text:  Add to cart
- list:
  - listitem:
    - link " View Product":
      - /url: /product_details/11
- img "ecommerce website products"
- heading "Rs. 359" [level=2]
- paragraph:
  - text: Half Sleeves Top Schiffli Detailing - Pink
  - link "Sleeveless tops":
    - img
    - text: Sleeveless tops
- text:  Add to cart
- heading "Rs. 359" [level=2]
- paragraph: Half Sleeves Top Schiffli Detailing - Pink
- text:  Add to cart
- list:
  - listitem:
    - link " View Product":
      - /url: /product_details/12
- img "ecommerce website products"
- heading "Rs. 278" [level=2]
- paragraph: Frozen Tops For Kids
- text:  Add to cart
- heading "Rs. 278" [level=2]
- paragraph: Frozen Tops For Kids
- text:  Add to cart
- list:
  - listitem:
    - link " View Product":
      - /url: /product_details/13
- img "ecommerce website products"
- heading "Rs. 679" [level=2]
- paragraph: Full Sleeves Top Cherry - Pink
- text:  Add to cart
- heading "Rs. 679" [level=2]
- paragraph: Full Sleeves Top Cherry - Pink
- text:  Add to cart
- list:
  - listitem:
    - link " View Product":
      - /url: /product_details/14
- img "ecommerce website products"
- heading "Rs. 315" [level=2]
- paragraph: Printed Off Shoulder Top - White
- text:  Add to cart
- heading "Rs. 315" [level=2]
- paragraph: Printed Off Shoulder Top - White
- text:  Add to cart
- list:
  - listitem:
    - link " View Product":
      - /url: /product_details/15
- img "ecommerce website products"
- heading "Rs. 478" [level=2]
- paragraph:
  - text: Sleeves Top and Short - Blue & Pink
  - link "Sleeveless tops":
    - img
    - text: Sleeveless tops
- text:  Add to cart
- heading "Rs. 478" [level=2]
- paragraph: Sleeves Top and Short - Blue & Pink
- text:  Add to cart
- list:
  - listitem:
    - link " View Product":
      - /url: /product_details/16
- img "ecommerce website products"
- heading "Rs. 1200" [level=2]
- paragraph: Little Girls Mr. Panda Shirt
- text:  Add to cart
- heading "Rs. 1200" [level=2]
- paragraph: Little Girls Mr. Panda Shirt
- text:  Add to cart
- list:
  - listitem:
    - link " View Product":
      - /url: /product_details/18
- img "ecommerce website products"
- heading "Rs. 1050" [level=2]
- paragraph: Sleeveless Unicorn Patch Gown - Pink
- text:  Add to cart
- heading "Rs. 1050" [level=2]
- paragraph: Sleeveless Unicorn Patch Gown - Pink
- text:  Add to cart
- list:
  - listitem:
    - link " View Product":
      - /url: /product_details/19
- img "ecommerce website products"
- heading "Rs. 1190" [level=2]
- paragraph: Cotton Mull Embroidered Dress
- text:  Add to cart
- heading "Rs. 1190" [level=2]
- paragraph: Cotton Mull Embroidered Dress
- text:  Add to cart
- list:
  - listitem:
    - link " View Product":
      - /url: /product_details/20
- img "ecommerce website products"
- heading "Rs. 1530" [level=2]
- paragraph: Blue Cotton Indie Mickey Dress
- text:  Add to cart
- heading "Rs. 1530" [level=2]
- paragraph: Blue Cotton Indie Mickey Dress
- text:  Add to cart
- list:
  - listitem:
    - link " View Product":
      - /url: /product_details/21
- img "ecommerce website products"
- heading "Rs. 1600" [level=2]
- paragraph: Long Maxi Tulle Fancy Dress Up Outfits -Pink
- text:  Add to cart
- heading "Rs. 1600" [level=2]
- paragraph: Long Maxi Tulle Fancy Dress Up Outfits -Pink
- text:  Add to cart
- list:
  - listitem:
    - link " View Product":
      - /url: /product_details/22
- img "ecommerce website products"
- heading "Rs. 1100" [level=2]
- paragraph: Sleeveless Unicorn Print Fit & Flare Net Dress - Multi
- text:  Add to cart
- heading "Rs. 1100" [level=2]
- paragraph: Sleeveless Unicorn Print Fit & Flare Net Dress - Multi
- text:  Add to cart
- list:
  - listitem:
    - link " View Product":
      - /url: /product_details/23
- img "ecommerce website products"
- heading "Rs. 849" [level=2]
- paragraph: Colour Blocked Shirt – Sky Blue
- text:  Add to cart
- heading "Rs. 849" [level=2]
- paragraph: Colour Blocked Shirt – Sky Blue
- text:  Add to cart
- list:
  - listitem:
    - link " View Product":
      - /url: /product_details/24
- img "ecommerce website products"
- heading "Rs. 1299" [level=2]
- paragraph:
  - text: Pure Cotton V-Neck
  - link "T-Shirt":
    - /url: "#"
    - img
    - text: T-Shirt
- text:  Add to cart
- heading "Rs. 1299" [level=2]
- paragraph: Pure Cotton V-Neck T-Shirt
- text:  Add to cart
- list:
  - listitem:
    - link " View Product":
      - /url: /product_details/28
- img "ecommerce website products"
- heading "Rs. 1000" [level=2]
- paragraph: Green Side Placket Detail T-Shirt
- text:  Add to cart
- heading "Rs. 1000" [level=2]
- paragraph: Green Side Placket Detail T-Shirt
- text:  Add to cart
- list:
  - listitem:
    - link " View Product":
      - /url: /product_details/29
- img "ecommerce website products"
- heading "Rs. 1500" [level=2]
- paragraph:
  - text: Premium Polo
  - link "T-Shirts":
    - /url: "#"
    - img
    - text: T-Shirts
- text:  Add to cart
- heading "Rs. 1500" [level=2]
- paragraph: Premium Polo T-Shirts
- text:  Add to cart
- list:
  - listitem:
    - link " View Product":
      - /url: /product_details/30
- img "ecommerce website products"
- heading "Rs. 850" [level=2]
- paragraph: Pure Cotton Neon Green Tshirt
- text:  Add to cart
- heading "Rs. 850" [level=2]
- paragraph: Pure Cotton Neon Green Tshirt
- text:  Add to cart
- list:
  - listitem:
    - link " View Product":
      - /url: /product_details/31
- img "ecommerce website products"
- heading "Rs. 799" [level=2]
- paragraph: Soft Stretch Jeans
- text:  Add to cart
- heading "Rs. 799" [level=2]
- paragraph: Soft Stretch Jeans
- text:  Add to cart
- list:
  - listitem:
    - link " View Product":
      - /url: /product_details/33
- img "ecommerce website products"
- heading "Rs. 1200" [level=2]
- paragraph: Regular Fit Straight Jeans
- text:  Add to cart
- heading "Rs. 1200" [level=2]
- paragraph: Regular Fit Straight Jeans
- text:  Add to cart
- list:
  - listitem:
    - link " View Product":
      - /url: /product_details/35
- img "ecommerce website products"
- heading "Rs. 1400" [level=2]
- paragraph: Grunt Blue Slim Fit Jeans
- text:  Add to cart
- heading "Rs. 1400" [level=2]
- paragraph: Grunt Blue Slim Fit Jeans
- text:  Add to cart
- list:
  - listitem:
    - link " View Product":
      - /url: /product_details/37
- img "ecommerce website products"
- heading "Rs. 2300" [level=2]
- paragraph: Rose Pink Embroidered Maxi Dress
- text:  Add to cart
- heading "Rs. 2300" [level=2]
- paragraph: Rose Pink Embroidered Maxi Dress
- text:  Add to cart
- list:
  - listitem:
    - link " View Product":
      - /url: /product_details/38
- img "ecommerce website products"
- heading "Rs. 3000" [level=2]
- paragraph: Cotton Silk Hand Block Print Saree
- text:  Add to cart
- heading "Rs. 3000" [level=2]
- paragraph: Cotton Silk Hand Block Print Saree
- text:  Add to cart
- list:
  - listitem:
    - link " View Product":
      - /url: /product_details/39
- img "ecommerce website products"
- heading "Rs. 3500" [level=2]
- paragraph: Rust Red Linen Saree
- text:  Add to cart
- heading "Rs. 3500" [level=2]
- paragraph: Rust Red Linen Saree
- text:  Add to cart
- list:
  - listitem:
    - link " View Product":
      - /url: /product_details/40
- img "ecommerce website products"
- heading "Rs. 5000" [level=2]
- paragraph: Beautiful Peacock Blue Cotton Linen Saree
- text:  Add to cart
- heading "Rs. 5000" [level=2]
- paragraph: Beautiful Peacock Blue Cotton Linen Saree
- text:  Add to cart
- list:
  - listitem:
    - link " View Product":
      - /url: /product_details/41
- img "ecommerce website products"
- heading "Rs. 1400" [level=2]
- paragraph: Lace Top For Women
- text:  Add to cart
- heading "Rs. 1400" [level=2]
- paragraph: Lace Top For Women
- text:  Add to cart
- list:
  - listitem:
    - link " View Product":
      - /url: /product_details/42
- img "ecommerce website products"
- heading "Rs. 1389" [level=2]
- paragraph: GRAPHIC DESIGN MEN T SHIRT - BLUE
- text:  Add to cart
- heading "Rs. 1389" [level=2]
- paragraph: GRAPHIC DESIGN MEN T SHIRT - BLUE
- text:  Add to cart
- list:
  - listitem:
    - link " View Product":
      - /url: /product_details/43
- insertion
- contentinfo:
  - heading "Subscription" [level=2]
  - textbox "Your email address"
  - button ""
  - paragraph: Get the most recent updates from our site and be updated your self...
  - paragraph: Copyright © 2021 All rights reserved
- link "":
  - /url: "#top"
```

# Test source

```ts
  61  |       await productsPage.addToCartModal.continueShopping();
  62  |       await productsPage.productCards.addToCart(expectedProducts[1].name);
  63  |       await productsPage.addToCartModal.viewCart();
  64  |     });
  65  | 
  66  |     await test.step('Verify products, prices, quantities and totals in the cart', async () => {
  67  |       for (const product of expectedProducts) {
  68  |         await cartPage.cartItemsTable.expectProduct(product);
  69  |       }
  70  |     });
  71  |   });
  72  | 
  73  |   test('Verify Product quantity in Cart', regressionTestDetails('@catalog', '@cart'), async ({ productsPage, productDetailsPage, cartPage }) => {
  74  |     const expectedProduct = {
  75  |       name: 'Blue Top',
  76  |       price: 500,
  77  |       quantity: 4
  78  |     };
  79  | 
  80  |     await test.step('Click on "View Product" of first product', async () => {
  81  |       await productsPage.productCards.openDetails(expectedProduct.name);
  82  |       await expect(productsPage.page).toHaveURL('product_details/1');
  83  |     });
  84  | 
  85  |     await test.step('Increase quantity to 4 and add product to cart', async () => {
  86  |       await productDetailsPage.changeQuantity(expectedProduct.quantity);
  87  |       await productDetailsPage.addProductToCart();
  88  |       await productDetailsPage.addToCartModal.viewCart();
  89  |     });
  90  | 
  91  |     await test.step('Verify that product is displayed in cart page with exact quantity', async () => {
  92  |       await cartPage.cartItemsTable.expectProduct(expectedProduct);
  93  |     });
  94  |   });
  95  | 
  96  |   test('Search Products and Verify Cart After Login', regressionTestDetails('@catalog', '@cart', '@auth'), async ({
  97  |     productsPage,
  98  |     cartPage,
  99  |     loginPage,
  100 |     homePage,
  101 |     registeredUser
  102 |   }) => {
  103 |     test.slow();
  104 | 
  105 |     const { userName, email, password } = registeredUser;
  106 |     let productNames: string[];
  107 | 
  108 |     await test.step('Search product', async () => {
  109 |       await productsPage.searchProduct('T-shirt');
  110 |       await expect(productsPage.searchedProductsTitle).toBeVisible();
  111 |       await productsPage.page.waitForLoadState('load');
  112 |     });
  113 | 
  114 |     await test.step('Verify all product names contain "T-shirt"', async () => {
  115 |       const productNames = productsPage.productCards.name;
  116 | 
  117 |       for (const productName of await productNames.all()) {
  118 |         await expect(productName).toContainText('T-shirt', { ignoreCase: true });
  119 |       }
  120 |     });
  121 | 
  122 |     await test.step('Add all searched products to cart', async () => {
  123 |       productNames = (await productsPage.productCards.name.allTextContents())
  124 |         .map(name => name.trim());
  125 |       expect(productNames.length).toBeGreaterThan(0);
  126 | 
  127 |       for (const productName of productNames) {
  128 |         await productsPage.productCards.addToCart(productName);
  129 |         await productsPage.addToCartModal.continueShopping();
  130 |       }
  131 |     });
  132 | 
  133 |     await test.step('Open cart and verify all searched products are visible', async () => {
  134 |       await productsPage.openNavBarOption('cart');
  135 | 
  136 |       for (const productName of productNames) {
  137 |         await expect(cartPage.cartItemsTable.getProductRow(productName).root).toBeVisible();
  138 |       }
  139 |     });
  140 | 
  141 |     await test.step('Open Signup / Login and log in as registered user', async () => {
  142 |       await cartPage.openNavBarOption('login');
  143 |       await expect(loginPage.loginTitle).toBeVisible();
  144 |       await loginPage.login({ email, password });
  145 |       await expect(homePage.navBar).toContainText(`Logged in as ${userName}`);
  146 |     });
  147 | 
  148 |     await test.step('Open cart again and verify products are still visible after login', async () => {
  149 |       await homePage.openNavBarOption('cart');
  150 | 
  151 |       for (const productName of productNames) {
  152 |         await expect(cartPage.cartItemsTable.getProductRow(productName).root).toBeVisible();
  153 |       }
  154 |     });
  155 |   });
  156 | 
  157 |   test('Add review on product', regressionTestDetails('@catalog'), async ({productsPage, productDetailsPage}) => {
  158 |     await test.step('Open card details page', async () => {
  159 |       await productsPage.productCards.openDetails('Blue Top');
  160 | 
> 161 |       await expect(productDetailsPage.reviewTitle).toBeVisible();
      |                                                    ^ Error: expect(locator).toBeVisible() failed
  162 |     });
  163 | 
  164 |     await test.step('Fill review and submit', async () => {
  165 |       const reviewData = createReviewData();
  166 | 
  167 |       await productDetailsPage.fillReviewDataAndSubmit(reviewData);
  168 | 
  169 |       await expect(productDetailsPage.reviewSuccessAlert).toBeVisible();
  170 |     });
  171 |   })
  172 | });
  173 | 
  174 | test.describe('Products categories and brands', () => {
  175 |   test('View categories products', regressionTestDetails('@catalog'), async ({ productsPage }) => {
  176 |     await test.step('Open subcategory - dress', async () => {
  177 |       await productsPage.leftSidebar.openSubcategory('Women', 'Dress');
  178 |       const productsCards = await productsPage.productCards.count();
  179 | 
  180 |       await expect(productsPage.title).toHaveText('Women -  Dress Products');
  181 |       expect(productsCards).toBeGreaterThan(0);
  182 |     });
  183 | 
  184 |     await test.step('Open subcategory - jeans', async () => {
  185 |       await productsPage.leftSidebar.openSubcategory('Men', 'Jeans');
  186 |       const productsCards = await productsPage.productCards.count();
  187 | 
  188 |       await expect(productsPage.title).toHaveText('Men -  Jeans Products');
  189 |       expect(productsCards).toBeGreaterThan(0);
  190 |     });
  191 |   });
  192 | 
  193 |   test('View brands products', regressionTestDetails('@catalog'), async ({ productsPage }) => {
  194 |     await test.step('Open brand - Polo', async () => {
  195 |       await productsPage.leftSidebar.openBrand('Polo');
  196 |       const productsCards = productsPage.productCards;
  197 | 
  198 |       await expect(productsPage.title).toHaveText('Brand -  Polo Products');
  199 |       await expect(productsCards.root).toHaveCount(6);
  200 |     });
  201 | 
  202 |     await test.step('Open brand - H&M', async () => {
  203 |       await productsPage.leftSidebar.openBrand('H&M');
  204 |       const productsCards = productsPage.productCards;
  205 | 
  206 |       await expect(productsPage.title).toHaveText('Brand -  H&M Products');
  207 |       await expect(productsCards.root).toHaveCount(5);
  208 |     });
  209 |   });
  210 | });
  211 | 
  212 | test('Add to cart from recommended items', regressionTestDetails('@catalog', '@cart'), async ({ homePage, cartPage }) => {
  213 |   const expectedProduct = {
  214 |     name: 'Blue Top',
  215 |     price: 500,
  216 |     quantity: 1
  217 |   };
  218 | 
  219 |   await test.step('Scroll to recommended items', async () => {
  220 |     await homePage.recomendedItems.scrollIntoViewIfNeeded();
  221 | 
  222 |     await expect(homePage.recomendedItems).toContainText('recommended items');
  223 |   });
  224 | 
  225 |   await test.step('Add recommended item to cart', async () => {
  226 |     await homePage.recomendedItemsCards.addToCart('Blue Top', true);
  227 | 
  228 |     await homePage.addToCartModal.viewCart();
  229 |   });
  230 | 
  231 |   await test.step('Verify that product is displayed in cart page', async () => {
  232 |     await cartPage.cartItemsTable.expectProduct(expectedProduct);
  233 |   });
  234 | });
  235 | 
```