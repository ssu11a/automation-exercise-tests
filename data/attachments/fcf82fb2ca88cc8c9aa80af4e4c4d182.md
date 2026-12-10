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
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByRole('link', { name: 'Download Invoice' })
    - locator resolved to <a href="/download_invoice/500" class="btn btn-default check_out">Download Invoice</a>
  - attempting click action
    - waiting for element to be visible, enabled and stable

```

```
Error: page.waitForEvent: Test timeout of 30000ms exceeded.
=========================== logs ===========================
waiting for event "download"
============================================================
```

# Page snapshot

```yaml
- generic [active] [ref=f51e1]:
  - banner [ref=f51e2]:
    - generic [ref=f51e5]:
      - generic [ref=f51e6]:
        - generic:
          - link "Automation Exercise website":
            - /url: /
            - img "Automation Exercise website"
      - list [ref=f51e9]:
        - listitem [ref=f51e10]:
          - link " Home" [ref=f51e11]:
            - /url: /
            - generic [ref=f51e12]: 
            - text: Home
        - listitem [ref=f51e13]:
          - link " Products" [ref=f51e14]:
            - /url: /products
            - generic [ref=f51e15]: 
            - text: Products
        - listitem [ref=f51e16]:
          - link " Cart" [ref=f51e17]:
            - /url: /view_cart
            - generic [ref=f51e18]: 
            - text: Cart
        - listitem [ref=f51e19]:
          - link " Logout" [ref=f51e20]:
            - /url: /logout
            - generic [ref=f51e21]: 
            - text: Logout
        - listitem [ref=f51e22]:
          - link " Delete Account" [ref=f51e23]:
            - /url: /delete_account
            - generic [ref=f51e24]: 
            - text: Delete Account
        - listitem [ref=f51e25]:
          - link " Test Cases" [ref=f51e26]:
            - /url: /test_cases
            - generic [ref=f51e27]: 
            - text: Test Cases
        - listitem [ref=f51e28]:
          - link " API Testing" [ref=f51e29]:
            - /url: /api_list
            - generic [ref=f51e30]: 
            - text: API Testing
        - listitem [ref=f51e31]:
          - link " Video Tutorials" [ref=f51e32]:
            - /url: https://www.youtube.com/c/AutomationExercise
            - generic [ref=f51e33]: 
            - text: Video Tutorials
        - listitem [ref=f51e34]:
          - link " Contact us" [ref=f51e35]:
            - /url: /contact_us
            - generic [ref=f51e36]: 
            - text: Contact us
        - listitem [ref=f51e37]:
          - generic [ref=f51e38]:
            - generic [ref=f51e39]: 
            - text: Logged in as Becky_McGlynn-05d38a38
  - generic [ref=f51e43]:
    - heading "Order Placed!" [level=2] [ref=f51e44]
    - paragraph [ref=f51e45]: Congratulations! Your order has been confirmed!
    - link "Download Invoice" [ref=f51e46] [cursor=pointer]:
      - /url: /download_invoice/500
    - link "Continue" [ref=f51e48] [cursor=pointer]:
      - /url: /
  - contentinfo [ref=f51e49]:
    - generic [ref=f51e54]:
      - heading "Subscription" [level=2] [ref=f51e55]
      - generic [ref=f51e56]:
        - textbox "Your email address" [ref=f51e57]
        - button "" [ref=f51e58] [cursor=pointer]
        - paragraph [ref=f51e60]: Get the most recent updates from our site and be updated your self...
    - paragraph [ref=f51e64]: Copyright © 2021 All rights reserved
```

# Test source

```ts
  27  |     accountCreatedPage,
  28  |     cartPage,
  29  |     checkoutPage,
  30  |     accountDeletedPage,
  31  |     disposableAccounts
  32  |   }) => {
  33  |     const userData = createRegisterUserData();
  34  |     const expectedAddress = createExpectedAddress(userData.signupForm);
  35  |     disposableAccounts.track({ email: userData.email, password: userData.password });
  36  | 
  37  |     await test.step('Register new user', async () => {
  38  |       await homePage.openNavBarOption('login');
  39  |       await loginPage.signUp({
  40  |         userName: userData.userName,
  41  |         email: userData.email,
  42  |       });
  43  |       await signupPage.fillSignupForm(userData.signupForm);
  44  |       await signupPage.submitSignupForm();
  45  |       await expect(accountCreatedPage.accountCreatedTitle).toBeVisible();
  46  |       await accountCreatedPage.continueToHomePage();
  47  |       await expect(homePage.navBar).toContainText(`Logged in as ${userData.userName}`);
  48  |     });
  49  | 
  50  |     await test.step('Add product to cart', async () => {
  51  |       await homePage.productCards.addToCart(expectedProduct.name);
  52  |       await homePage.addToCartModal.continueShopping();
  53  |     });
  54  | 
  55  |     await test.step('Process checkout', async () => {
  56  |       await homePage.openNavBarOption('cart');
  57  |       await expect(cartPage.page).toHaveURL(/cart/);
  58  |       await cartPage.submitProcessCheckout();
  59  |     });
  60  | 
  61  |     await test.step('Verify delivery and billing address details', async () => {
  62  |       await checkoutPage.checkAddressDetails(checkoutPage.deliveryAddressBlock, expectedAddress);
  63  |       await checkoutPage.checkAddressDetails(checkoutPage.billingAddressBlock, expectedAddress);
  64  |     });
  65  | 
  66  |     await test.step('Delete account', async () => {
  67  |       await homePage.openNavBarOption('deleteAccount');
  68  |       await expect(accountDeletedPage.accountDeletedTitle).toBeVisible();
  69  |       await accountDeletedPage.continueToHomePage();
  70  |     });
  71  |   });
  72  | 
  73  |   test('Download Invoice after purchase order', regressionTestDetails('@checkout', '@invoice'), async ({
  74  |     homePage,
  75  |     loginPage,
  76  |     signupPage,
  77  |     accountCreatedPage,
  78  |     cartPage,
  79  |     checkoutPage,
  80  |     paymentPage,
  81  |     paymentDonePage,
  82  |     accountDeletedPage,
  83  |     disposableAccounts
  84  |   }) => {
  85  |     const userData = createRegisterUserData();
  86  |     const expectedAddress = createExpectedAddress(userData.signupForm);
  87  |     const paymentData = createPaymentData(userData.signupForm.addressInfo);
  88  |     disposableAccounts.track({ email: userData.email, password: userData.password });
  89  | 
  90  |     await test.step('Add product to cart', async () => {
  91  |       await homePage.productCards.addToCart(expectedProduct.name);
  92  |       await homePage.addToCartModal.continueShopping();
  93  |     });
  94  | 
  95  |     await test.step('Open cart and proceed to checkout', async () => {
  96  |       await homePage.openNavBarOption('cart');
  97  |       await expect(cartPage.page).toHaveURL(/cart/);
  98  |       await cartPage.submitProcessCheckout();
  99  |     });
  100 | 
  101 |     await test.step('Register new user during checkout', async () => {
  102 |       await cartPage.continueToLoginPage();
  103 |       await loginPage.signUp({ userName: userData.userName, email: userData.email });
  104 |       await signupPage.fillSignupForm(userData.signupForm);
  105 |       await signupPage.submitSignupForm();
  106 |       await expect(accountCreatedPage.accountCreatedTitle).toBeVisible();
  107 |       await accountCreatedPage.continueToHomePage();
  108 |       await expect(homePage.navBar).toContainText(`Logged in as ${userData.userName}`);
  109 |     });
  110 | 
  111 |     await test.step('Return to checkout and verify address', async () => {
  112 |       await homePage.openNavBarOption('cart');
  113 |       await cartPage.submitProcessCheckout();
  114 |       await checkoutPage.checkAddressDetails(checkoutPage.deliveryAddressBlock, expectedAddress);
  115 |       await checkoutPage.checkAddressDetails(checkoutPage.billingAddressBlock, expectedAddress);
  116 |     });
  117 | 
  118 |     await test.step('Place order and enter payment details', async () => {
  119 |       await checkoutPage.fillCommentTextArea('Invoice Test Order');
  120 |       await checkoutPage.placeOrder();
  121 |       await paymentPage.fillPaymentDetails(paymentData);
  122 |       await paymentPage.submitPayment();
  123 |       await expect(paymentDonePage.orderPlacedHeading).toBeVisible();
  124 |     });
  125 | 
  126 |     await test.step('Download and verify invoice', async () => {
> 127 |       const downloadPromise = paymentDonePage.page.waitForEvent('download');
      |                                                    ^ Error: page.waitForEvent: Test timeout of 30000ms exceeded.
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
  218 |       await expect(paymentDonePage.orderPlacedHeading).toBeVisible();
  219 |     });
  220 | 
  221 |     await test.step('Download and verify invoice', async () => {
  222 |       const downloadPromise = paymentDonePage.page.waitForEvent('download');
  223 |       await paymentDonePage.downloadInvoiceBtn.click();
  224 |       const download = await downloadPromise;
  225 |       expect(download.suggestedFilename()).toBe('invoice.txt');
  226 |       const invoicePath = await download.path();
  227 | 
```