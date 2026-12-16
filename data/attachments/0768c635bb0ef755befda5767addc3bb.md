# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: regression/products.spec.ts >> Actions with products >> Search Products and Verify Cart After Login
- Location: tests/regression/products.spec.ts:96:7

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('#cart_info_table').getByRole('link').filter({ hasText: 'Pure Cotton V-Neck T-ShirtT-shirt designs' }).locator('xpath=ancestor::tr[1]')
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for locator('#cart_info_table').getByRole('link').filter({ hasText: 'Pure Cotton V-Neck T-ShirtT-shirt designs' }).locator('xpath=ancestor::tr[1]')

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
- list:
  - listitem:
    - link "Home":
      - /url: /
  - listitem: Shopping Cart
- text: Proceed To Checkout
- table:
  - rowgroup:
    - row "Item Description Price Quantity Total":
      - cell "Item"
      - cell "Description"
      - cell "Price"
      - cell "Quantity"
      - cell "Total"
      - cell
  - rowgroup:
    - row "Product Image Pure Cotton V-Neck T-Shirt Men > Tshirts Rs. 1299 1 Rs. 1299 ":
      - cell "Product Image":
        - link "Product Image":
          - /url: ""
          - img "Product Image"
      - cell "Pure Cotton V-Neck T-Shirt Men > Tshirts":
        - heading "Pure Cotton V-Neck T-Shirt" [level=4]:
          - link "Pure Cotton V-Neck T-Shirt":
            - /url: /product_details/28
        - paragraph: Men > Tshirts
      - cell "Rs. 1299":
        - paragraph: Rs. 1299
      - cell "1":
        - button "1"
      - cell "Rs. 1299":
        - paragraph: Rs. 1299
      - cell ""
    - row "Product Image Green Side Placket Detail T-Shirt Men > Tshirts Rs. 1000 1 Rs. 1000 ":
      - cell "Product Image":
        - link "Product Image":
          - /url: ""
          - img "Product Image"
      - cell "Green Side Placket Detail T-Shirt Men > Tshirts":
        - heading "Green Side Placket Detail T-Shirt" [level=4]:
          - link "Green Side Placket Detail T-Shirt":
            - /url: /product_details/29
        - paragraph: Men > Tshirts
      - cell "Rs. 1000":
        - paragraph: Rs. 1000
      - cell "1":
        - button "1"
      - cell "Rs. 1000":
        - paragraph: Rs. 1000
      - cell ""
    - row "Product Image Premium Polo T-Shirts Men > Tshirts Rs. 1500 1 Rs. 1500 ":
      - cell "Product Image":
        - link "Product Image":
          - /url: ""
          - img "Product Image"
      - cell "Premium Polo T-Shirts Men > Tshirts":
        - heading "Premium Polo T-Shirts" [level=4]:
          - link "Premium Polo T-Shirts":
            - /url: /product_details/30
        - paragraph: Men > Tshirts
      - cell "Rs. 1500":
        - paragraph: Rs. 1500
      - cell "1":
        - button "1"
      - cell "Rs. 1500":
        - paragraph: Rs. 1500
      - cell ""
- insertion
- contentinfo:
  - heading "Subscription" [level=2]
  - textbox "Your email address"
  - button ""
  - paragraph: Get the most recent updates from our site and be updated your self...
  - paragraph:
    - text: Copyright © 2021 All rights reserved
    - link "Copyright registration service":
      - img
      - text: Copyright registration service
```

# Test source

```ts
  37  |       await expect(productDetailsPage.price).toBeVisible();
  38  |       await expect(productDetailsPage.availability).toBeVisible();
  39  |       await expect(productDetailsPage.condition).toBeVisible();
  40  |       await expect(productDetailsPage.brand).toBeVisible();
  41  |     });
  42  |   });
  43  | 
  44  |   test('Search product', regressionTestDetails('@catalog'), async ({ productsPage }) => {
  45  |     await test.step('Enter product name in search input and click search button', async () => {
  46  |       await productsPage.searchProduct('Blue Top');
  47  |       await expect(productsPage.searchedProductsTitle).toBeVisible();
  48  |       await expect(productsPage.productCards.getByName('Blue Top')).toBeVisible();
  49  |     });
  50  |   });
  51  | 
  52  |   // eslint-disable-next-line playwright/expect-expect
  53  |   test('Add Products in Cart', regressionTestDetails('@catalog', '@cart'), async ({ productsPage, cartPage }) => {
  54  |     const expectedProducts = [
  55  |       { name: 'Blue Top', price: 500, quantity: 1 },
  56  |       { name: 'Men Tshirt', price: 400, quantity: 1 }
  57  |     ];
  58  | 
  59  |     await test.step('Hover over first product and click "Add to cart"', async () => {
  60  |       await productsPage.productCards.addToCart(expectedProducts[0].name);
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
> 137 |         await expect(cartPage.cartItemsTable.getProductRow(productName).root).toBeVisible();
      |                                                                               ^ Error: expect(locator).toBeVisible() failed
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
  161 |       await expect(productDetailsPage.reviewTitle).toBeVisible();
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