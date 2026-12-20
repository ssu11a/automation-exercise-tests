import { test, expect, apiTestDetails } from '@fixtures';
import { toCredentials } from '@testData';

test.describe('Login verification API', () => {
  test('Verifies valid credentials', apiTestDetails('@auth'), async ({ automationApi, registeredUser }) => {
    await test.step('POST /api/verifyLogin with valid credentials', async () => {
      const result = await automationApi.verifyLogin(toCredentials(registeredUser));

      expect(result.status, 'The HTTP status is 200').toBe(200);
      expect(result.body, 'The response body contains code 200 and "User exists!"').toEqual({ responseCode: 200, message: 'User exists!' });
    });
  });

  test('Requires both login parameters', apiTestDetails('@auth', '@negative'), async ({ automationApi }) => {
    await test.step('POST /api/verifyLogin without an email address', async () => {
      const result = await automationApi.verifyLoginWithoutEmail('irrelevant-password');

      expect(result.status, 'The HTTP status is 200').toBe(200);
      expect(result.body, 'The response body contains code 400 and reports a missing email or password').toEqual({
        responseCode: 400,
        message: 'Bad request, email or password parameter is missing in POST request.'
      });
    });
  });

  test('Rejects DELETE to login verification', apiTestDetails('@auth', '@negative'), async ({ automationApi }) => {
    await test.step('DELETE /api/verifyLogin', async () => {
      const result = await automationApi.deleteVerifyLogin();

      expect(result.status, 'The HTTP status is 200').toBe(200);
      expect(result.body, 'The response body contains code 405 and reports that DELETE is unsupported').toEqual({
        responseCode: 405,
        message: 'This request method is not supported.'
      });
    });
  });

  test('Rejects invalid credentials', apiTestDetails('@auth', '@negative'), async ({ automationApi }) => {
    await test.step('POST /api/verifyLogin with invalid credentials', async () => {
      const result = await automationApi.verifyLogin({
        email: 'missing-user@example.com',
        password: 'incorrect-password'
      });

      expect(result.status, 'The HTTP status is 200').toBe(200);
      expect(result.body, 'The response body contains code 404 and "User not found!"').toEqual({ responseCode: 404, message: 'User not found!' });
    });
  });
});
