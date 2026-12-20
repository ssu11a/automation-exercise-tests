import { test, expect, regressionTestDetails } from "@fixtures";

test.beforeEach(async ({ homePage }) => {
  await test.step('Open the home page', async () => {
    await homePage.goto();
    await expect(homePage.logo, 'The home page logo is visible').toBeVisible();
  });
});

test.describe('Subscription cases', () => {
  test('Verify Subscription in home page', regressionTestDetails('@subscription'), async ({ homePage }) => {
    await test.step('Scroll down to footer', async () => {
      await homePage.subscribeInput.scrollIntoViewIfNeeded();
      await expect(homePage.subscribeTitle, 'The subscription heading is visible').toBeVisible();
    });

    await test.step('Enter email address in input and click arrow button', async () => {
      await homePage.subscribe('test@examole.com');
      await expect(
        homePage.successSubscribeSpan,
        'A subscription confirmation appears on the home page'
      ).toBeVisible();
    });
  });

  test('Verify Subscription in Cart page', regressionTestDetails('@subscription', '@cart'), async ({ homePage, cartPage }) => {
    await test.step('Open the cart page', async () => {
      await homePage.openNavBarOption('cart');
      await expect(cartPage.emptyCartSpan, 'The empty cart message is visible').toBeVisible();
    });

    await test.step('Enter email address in input and click arrow button', async () => {
      await cartPage.subscribe('test@example.com');
      await expect(
        cartPage.successSubscribeSpan,
        'A subscription confirmation appears on the cart page'
      ).toBeVisible();
    });
  });

  test('Verify Scroll Up using "Arrow" button and Scroll Down functionality', regressionTestDetails('@navigation'), async ({ homePage }) => {
    await test.step('Scroll down to bottom of the page', async () => {
      await homePage.subscribeTitle.scrollIntoViewIfNeeded();
      await expect(homePage.subscribeTitle, 'The subscription heading is in the viewport').toBeInViewport();
    });

    await test.step('Click scroll up button and verify page scrolled up', async () => {
      await homePage.scrollUpBtn.click();
      await expect(homePage.sliderCarousel, 'The home page carousel is in the viewport').toBeInViewport();
      await expect(
        homePage.sliderCarousel,
        'The carousel displays "Full-Fledged practice website for Automation Engineers"'
      ).toContainText('Full-Fledged practice website for Automation Engineers');
    });
  });

  test('Verify Scroll Up without "Arrow" button and Scroll Down functionality', regressionTestDetails('@navigation'), async ({ homePage }) => {
    await test.step('Scroll down to bottom of the page', async () => {
      await homePage.subscribeTitle.scrollIntoViewIfNeeded();
      await expect(homePage.subscribeTitle, 'The subscription heading is in the viewport').toBeInViewport();
    });

    await test.step('Scroll up to top of the page', async () => {
      await homePage.sliderCarousel.scrollIntoViewIfNeeded();
      await expect(homePage.sliderCarousel, 'The home page carousel is in the viewport').toBeInViewport();
      await expect(
        homePage.sliderCarousel,
        'The carousel displays "Full-Fledged practice website for Automation Engineers"'
      ).toContainText('Full-Fledged practice website for Automation Engineers');
    });
  });
});

;
