# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: regression/cart.spec.ts >> Order cases >> Place Order: Register while Checkout
- Location: tests/regression/cart.spec.ts:150:7

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByText('Order Placed!')
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for getByText('Order Placed!')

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
      - link " Logout":
        - /url: /logout
    - listitem:
      - link " Delete Account":
        - /url: /delete_account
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
    - listitem:  Logged in as Constance_Hand-a3c24276
- list:
  - listitem:
    - link "Home":
      - /url: /
  - listitem: Payment
- heading "Payment" [level=2]
- text: Name on Card
- textbox: Constance Hand
- text: Card Number
- textbox: "4122434203251"
- text: CVC
- textbox "ex. 311": "350"
- text: Expiration
- textbox "MM": "04"
- textbox "YYYY": "2030"
- text: Your order has been placed successfully!
- button "Pay and Confirm Order"
- contentinfo:
  - heading "Subscription" [level=2]
  - textbox "Your email address"
  - button ""
  - paragraph: Get the most recent updates from our site and be updated your self...
  - paragraph:
    - text: Copyright © 2021 All rights reserved
    - link "File a Trademark":
      - img
      - text: File a Trademark
- insertion
```

# Test source

```ts
  118 |     await test.step('Place order and enter payment details', async () => {
  119 |       await checkoutPage.fillCommentTextArea('Invoice Test Order');
  120 |       await checkoutPage.placeOrder();
  121 |       await paymentPage.fillPaymentDetails(paymentData);
  122 |       await paymentPage.submitPayment();
  123 |       await expect(paymentDonePage.orderPlacedHeading).toBeVisible();
  124 |     });
  125 | 
  126 |     await test.step('Download and verify invoice', async () => {
  127 |       const downloadPromise = paymentDonePage.page.waitForEvent('download');
  128 |       await paymentDonePage.downloadInvoiceBtn.click();
  129 |       const download = await downloadPromise;
  130 |       
  131 |       expect(download.suggestedFilename()).toBe('invoice.txt');
  132 |       
  133 |       const invoicePath = await download.path();
  134 | 
  135 |       const invoiceText = await readFile(invoicePath, 'utf8');
  136 | 
  137 |       const { firstName, lastName } = userData.signupForm.addressInfo;
  138 |       expect(invoiceText).toContain(`Hi ${firstName} ${lastName}, Your total purchase amount is ${expectedProduct.price}. Thank you`);
  139 |     });
  140 | 
  141 |     await test.step('Continue to home page and delete account', async () => {
  142 |       await paymentDonePage.continueBtn.click();
  143 |       await expect(homePage.sliderCarousel).toBeVisible();
  144 |       await homePage.openNavBarOption('deleteAccount');
  145 |       await expect(accountDeletedPage.accountDeletedTitle).toBeVisible();
  146 |       await accountDeletedPage.continueToHomePage();
  147 |     });
  148 |   });
  149 | 
  150 |   test('Place Order: Register while Checkout', regressionTestDetails('@checkout', '@auth'), async ({
  151 |     homePage,
  152 |     cartPage,
  153 |     loginPage,
  154 |     signupPage,
  155 |     accountCreatedPage,
  156 |     checkoutPage,
  157 |     paymentPage,
  158 |     paymentDonePage,
  159 |     disposableAccounts
  160 |   }) => {
  161 |     const registerUserData = createRegisterUserData();
  162 |     const paymentData = createPaymentData(registerUserData.signupForm.addressInfo);
  163 |     const expectedAddress = createExpectedAddress(registerUserData.signupForm);
  164 |     disposableAccounts.track({
  165 |       email: registerUserData.email,
  166 |       password: registerUserData.password
  167 |     });
  168 | 
  169 |     await test.step('Add product to cart', async () => {
  170 |       await homePage.productCards.addToCart(expectedProduct.name);
  171 |     });
  172 | 
  173 |     await test.step('Open cart', async () => {
  174 |       await homePage.addToCartModal.viewCart();
  175 |       await expect(cartPage.cartItemsTable.root).toBeVisible();
  176 |     });
  177 | 
  178 |     await test.step('Process checkout', async () => {
  179 |       await cartPage.submitProcessCheckout();
  180 |       await cartPage.continueToLoginPage();
  181 |     });
  182 | 
  183 |     await test.step('Fill all details in Signup and create account', async () => {
  184 |       await loginPage.signUp({ userName: registerUserData.userName, email: registerUserData.email });
  185 |       await signupPage.fillSignupForm(registerUserData.signupForm);
  186 |       await signupPage.submitSignupForm();
  187 |     });
  188 | 
  189 |     await test.step('Verify account created and continue to home page', async () => {
  190 |       await expect(accountCreatedPage.accountCreatedTitle).toBeVisible();
  191 |       await accountCreatedPage.continueToHomePage();
  192 |     });
  193 | 
  194 |     await test.step('Verify logged in as username at top and go to cart', async () => {
  195 |       await expect(homePage.navBar).toContainText(`Logged in as ${registerUserData.userName}`);
  196 |       await homePage.openNavBarOption('cart');
  197 |     });
  198 | 
  199 |     await test.step('Process checkout', async () => {
  200 |       await cartPage.submitProcessCheckout();
  201 |     });
  202 | 
  203 |     await test.step('Verify address and order details', async () => {
  204 |       await checkoutPage.checkAddressDetails(checkoutPage.deliveryAddressBlock, expectedAddress);
  205 |       await checkoutPage.checkAddressDetails(checkoutPage.billingAddressBlock, expectedAddress);
  206 |       await checkoutPage.cartItemsTable.expectProduct(expectedProduct);
  207 |     });
  208 | 
  209 |     await test.step('Enter description in comment text area and click "Place Order"', async () => {
  210 |       await checkoutPage.fillCommentTextArea('Order Message');
  211 |       await checkoutPage.placeOrder();
  212 |     });
  213 | 
  214 |     await test.step('Enter payment details and submit', async () => {
  215 |       await paymentPage.fillPaymentDetails(paymentData);
  216 |       await paymentPage.submitPayment();
  217 | 
> 218 |       await expect(paymentDonePage.orderPlacedHeading).toBeVisible();
      |                                                        ^ Error: expect(locator).toBeVisible() failed
  219 |     });
  220 | 
  221 |     await test.step('Download and verify invoice', async () => {
  222 |       const downloadPromise = paymentDonePage.page.waitForEvent('download');
  223 |       await paymentDonePage.downloadInvoiceBtn.click();
  224 |       const download = await downloadPromise;
  225 |       expect(download.suggestedFilename()).toBe('invoice.txt');
  226 |       const invoicePath = await download.path();
  227 | 
  228 |       const invoiceText = await readFile(invoicePath, 'utf8');
  229 | 
  230 |       const { firstName, lastName } = registerUserData.signupForm.addressInfo;
  231 |       expect(invoiceText).toContain(
  232 |         `Hi ${firstName} ${lastName}, Your total purchase amount is ${expectedProduct.price}. Thank you`
  233 |       );
  234 |     });
  235 | 
  236 |     await test.step('Continue to home page', async () => {
  237 |       await paymentDonePage.continueBtn.click();
  238 | 
  239 |       await expect(homePage.sliderCarousel).toBeVisible();
  240 |     });
  241 |   });
  242 | 
  243 |   test('Place Order: Login before Checkout', regressionTestDetails('@checkout', '@auth'), async ({
  244 |     homePage,
  245 |     loginPage,
  246 |     cartPage,
  247 |     checkoutPage,
  248 |     paymentPage,
  249 |     paymentDonePage,
  250 |     registeredUser
  251 |   }) => {
  252 |     const { userName, email, password } = registeredUser;
  253 |     const expectedAddress = createExpectedAddress(registeredUser.signupForm);
  254 |     const paymentData = createPaymentData(registeredUser.signupForm.addressInfo);
  255 | 
  256 |     await test.step('Open login page and log in as registered user', async () => {
  257 |       await homePage.openNavBarOption('login');
  258 |       await loginPage.login({ email, password });
  259 |       await expect(homePage.navBar).toContainText(`Logged in as ${userName}`);
  260 |     });
  261 | 
  262 |     await test.step('Add product to cart', async () => {
  263 |       await homePage.productCards.addToCart(expectedProduct.name);
  264 |     });
  265 | 
  266 |     await test.step('Open cart', async () => {
  267 |       await homePage.addToCartModal.viewCart();
  268 |       await expect(cartPage.cartItemsTable.root).toBeVisible();
  269 |     });
  270 | 
  271 |     await test.step('Process checkout', async () => {
  272 |       await cartPage.submitProcessCheckout();
  273 |     });
  274 | 
  275 |     await test.step('Verify address details and review order', async () => {
  276 |       await checkoutPage.checkAddressDetails(checkoutPage.deliveryAddressBlock, expectedAddress);
  277 |       await checkoutPage.checkAddressDetails(checkoutPage.billingAddressBlock, expectedAddress);
  278 |       await checkoutPage.cartItemsTable.expectProduct(expectedProduct);
  279 |     });
  280 | 
  281 |     await test.step('Enter order description and place order', async () => {
  282 |       await checkoutPage.fillCommentTextArea('Order Message');
  283 |       await checkoutPage.placeOrder();
  284 |     });
  285 | 
  286 |     await test.step('Enter payment details and confirm order', async () => {
  287 |       await paymentPage.fillPaymentDetails(paymentData);
  288 |       await paymentPage.submitPayment();
  289 | 
  290 |       await expect(paymentDonePage.orderPlacedHeading).toBeVisible();
  291 |     });
  292 |   });
  293 | 
  294 |   test('Remove products from cart', regressionTestDetails('@cart'), async ({
  295 |     homePage,
  296 |     cartPage
  297 |   }) => {
  298 |     await test.step('Add product to cart', async () => {
  299 |       await homePage.productCards.addToCart(expectedProduct.name);
  300 |     });
  301 | 
  302 |     await test.step('Open cart', async () => {
  303 |       await homePage.addToCartModal.viewCart();
  304 |       await expect(cartPage.cartItemsTable.root).toBeVisible();
  305 |     });
  306 | 
  307 |     await test.step('Remove product from cart', async () => {
  308 |       await cartPage.cartItemsTable.removeProduct(expectedProduct.name);
  309 |       await cartPage.cartItemsTable.expectProductNotPresent(expectedProduct.name);
  310 |     });
  311 |   });
  312 | });
  313 | 
```