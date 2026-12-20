import { test, expect } from '@fixtures';

test('Product catalogue and product details are available', {
  tag: ['@smoke', '@catalog'],
  annotation: [
    { type: '@allure.label.severity', description: 'critical' },
    { type: 'description', description: 'The product catalogue and key product details are available to the shopper.' }
  ]
}, async ({
  homePage,
  productsPage,
  productDetailsPage
}) => {
  await test.step('Open the product catalogue from the home page', async () => {
    await homePage.goto();
    await homePage.openNavBarOption('products');
    await expect(productsPage.title, 'The catalogue heading reads "All Products"').toHaveText('All Products');
  });

  await test.step('Open the product details for Blue Top', async () => {
    await productsPage.productCards.openDetails('Blue Top');
    await expect(productDetailsPage.productName, 'The product name is visible').toBeVisible();
    await expect(productDetailsPage.price, 'The product price is visible').toBeVisible();
    await expect(productDetailsPage.availability, 'Product availability is visible').toBeVisible();
  });
});
