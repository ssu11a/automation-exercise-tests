import { test, expect, apiTestDetails } from '@fixtures';

test.describe('Catalogue API', () => {
  test('Returns all products', apiTestDetails('@catalog'), async ({ automationApi }) => {
    await test.step('GET /api/productsList', async () => {
      const result = await automationApi.getProducts();

      expect(result.status, 'The HTTP status is 200').toBe(200);
      expect(result.body.responseCode).toBe(200);
      expect(result.body.products).not.toHaveLength(0);
      expect(result.body.products, 'At least one product has an ID, name, rupee price, brand, category and user type').toEqual(expect.arrayContaining([
        expect.objectContaining({
          id: expect.any(Number),
          name: expect.any(String),
          price: expect.stringMatching(/^Rs\. \d+$/),
          brand: expect.any(String),
          category: expect.objectContaining({
            category: expect.any(String),
            usertype: expect.objectContaining({ usertype: expect.any(String) })
          })
        })
      ]));
    });
  });

  test('Rejects POST to the products list', apiTestDetails('@catalog', '@negative'), async ({ automationApi }) => {
    await test.step('POST /api/productsList', async () => {
      const result = await automationApi.postProducts();

      expect(result.status, 'The HTTP status is 200').toBe(200);
      expect(result.body, 'The response body contains code 405 and reports that POST is unsupported').toEqual({
        responseCode: 405,
        message: 'This request method is not supported.'
      });
    });
  });

  test('Returns all brands', apiTestDetails('@catalog'), async ({ automationApi }) => {
    await test.step('GET /api/brandsList', async () => {
      const result = await automationApi.getBrands();

      expect(result.status, 'The HTTP status is 200').toBe(200);
      expect(result.body.responseCode).toBe(200);
      expect(result.body.brands).not.toHaveLength(0);
      expect(result.body.brands, 'At least one brand has a numeric ID and a brand name').toEqual(expect.arrayContaining([
        expect.objectContaining({ id: expect.any(Number), brand: expect.any(String) })
      ]));
    });
  });

  test('Rejects PUT to the brands list', apiTestDetails('@catalog', '@negative'), async ({ automationApi }) => {
    await test.step('PUT /api/brandsList', async () => {
      const result = await automationApi.putBrands();

      expect(result.status, 'The HTTP status is 200').toBe(200);
      expect(result.body, 'The response body contains code 405 and reports that PUT is unsupported').toEqual({
        responseCode: 405,
        message: 'This request method is not supported.'
      });
    });
  });

  test('Searches products by term', apiTestDetails('@catalog', '@search'), async ({ automationApi }) => {
    await test.step('POST /api/searchProduct with the search term "Blue Top"', async () => {
      const result = await automationApi.searchProducts('Blue Top');

      expect(result.status, 'The HTTP status is 200').toBe(200);
      expect(result.body.responseCode).toBe(200);
      expect(result.body.products, 'The search results include "Blue Top"').toEqual(expect.arrayContaining([
        expect.objectContaining({ name: 'Blue Top' })
      ]));
    });
  });

  test('Requires the search_product parameter', apiTestDetails('@catalog', '@search', '@negative'), async ({ automationApi }) => {
    await test.step('POST /api/searchProduct without search_product', async () => {
      const result = await automationApi.searchProductsWithoutTerm();

      expect(result.status, 'The HTTP status is 200').toBe(200);
      expect(result.body, 'The response body contains code 400 and identifies the missing search_product parameter').toEqual({
        responseCode: 400,
        message: 'Bad request, search_product parameter is missing in POST request.'
      });
    });
  });
});
