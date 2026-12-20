import { test, expect } from '@fixtures';

test('Product can be added to cart', {
  tag: ['@smoke', '@cart'],
  annotation: [
    { type: '@allure.label.severity', description: 'critical' },
    { type: 'description', description: 'A shopper can add a product to the cart and see its details.' }
  ]
}, async ({
  homePage,
  cartPage
}) => {
  const product = { name: 'Blue Top', price: 500, quantity: 1 };

  await test.step('Open the home page and add Blue Top to the cart', async () => {
    await homePage.goto();
    await homePage.productCards.addToCart(product.name);
  });

  await test.step('View the cart and check the item details', async () => {
    await homePage.addToCartModal.viewCart();
    await expect(cartPage.cartItemsTable.root, 'The cart table is visible').toBeVisible();
    await cartPage.cartItemsTable.expectProduct(product);
  });
});
