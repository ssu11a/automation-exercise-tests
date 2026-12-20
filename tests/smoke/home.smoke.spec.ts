import { test, expect } from '@fixtures';

test('Home page and primary navigation', {
  tag: ['@smoke', '@navigation'],
  annotation: [
    { type: '@allure.label.severity', description: 'critical' },
    { type: 'description', description: 'The home page is available and navigation to the product catalogue works.' }
  ]
}, async ({ homePage, productsPage }) => {
  await test.step('Open the home page', async () => {
    await homePage.goto();
    await expect(homePage.logo, 'The home page logo is visible').toBeVisible();
    await expect(homePage.sliderCarousel, 'The home page carousel is visible').toBeVisible();
  });

  await test.step('Open the product catalogue', async () => {
    await homePage.openNavBarOption('products');
    await expect(productsPage.title, 'The catalogue heading reads "All Products"').toHaveText('All Products');
  });
});
