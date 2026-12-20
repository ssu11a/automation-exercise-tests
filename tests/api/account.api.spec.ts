import { test, expect, apiTestDetails } from '@fixtures';
import { createRegisterUserData, toAccountRequest, toCredentials } from '@testData';

test.describe('User account API', () => {
  test('Creates a user account', apiTestDetails('@account'), async ({ automationApi }) => {
    const user = createRegisterUserData();

    try {
      await test.step('POST /api/createAccount with new user details', async () => {
        const result = await automationApi.createAccount(toAccountRequest(user));

        expect(result.status, 'The HTTP status is 200').toBe(200);
        expect(result.body, 'The response body contains code 201 and "User created!"').toEqual({ responseCode: 201, message: 'User created!' });
      });
    } finally {
      await automationApi.deleteAccount(toCredentials(user));
    }
  });

  test('Deletes a user account', apiTestDetails('@account'), async ({ automationApi }) => {
    const user = createRegisterUserData();

    await test.step('POST /api/createAccount with new user details', async () => {
      const createResult = await automationApi.createAccount(toAccountRequest(user));

      expect(createResult.body, 'The response body contains code 201 and "User created!"').toEqual({ responseCode: 201, message: 'User created!' });
    });

    await test.step('DELETE /api/deleteAccount with the new account credentials', async () => {
      const result = await automationApi.deleteAccount(toCredentials(user));

      expect(result.status, 'The HTTP status is 200').toBe(200);
      expect(result.body, 'The response body contains code 200 and "Account deleted!"').toEqual({ responseCode: 200, message: 'Account deleted!' });
    });
  });

  test('Updates a user account', apiTestDetails('@account'), async ({ automationApi, registeredUser }) => {
    const updatedName = `${registeredUser.userName}-updated`;

    await test.step('PUT /api/updateAccount with a new name and city', async () => {
      const result = await automationApi.updateAccount({
        ...toAccountRequest(registeredUser),
        name: updatedName,
        city: 'Updated City'
      });

      expect(result.status, 'The HTTP status is 200').toBe(200);
      expect(result.body, 'The response body contains code 200 and "User updated!"').toEqual({ responseCode: 200, message: 'User updated!' });
    });
  });

  test('Returns a user account by email', apiTestDetails('@account'), async ({ automationApi, registeredUser }) => {
    await test.step('GET /api/getUserDetailByEmail with the registered email address', async () => {
      const result = await automationApi.getUserDetailByEmail(registeredUser.email);

      expect(result.status, 'The HTTP status is 200').toBe(200);
      expect(result.body.responseCode).toBe(200);
      expect(result.body.user, 'The email, username, first name and last name match the registered user').toEqual(expect.objectContaining({
        email: registeredUser.email,
        name: registeredUser.userName,
        first_name: registeredUser.signupForm.addressInfo.firstName,
        last_name: registeredUser.signupForm.addressInfo.lastName
      }));
    });
  });
});
