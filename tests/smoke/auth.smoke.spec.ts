import { test, expect } from '@fixtures';

test('Registered user can log in', {
  tag: ['@smoke', '@auth'],
  annotation: [
    { type: '@allure.label.severity', description: 'critical' },
    { type: 'description', description: 'A registered user can successfully sign in.' }
  ]
}, async ({
  homePage,
  loginPage,
  registeredUser
}) => {
  const { userName, email, password } = registeredUser;

  await test.step('Open the login page from the home page', async () => {
    await homePage.goto();
    await homePage.openNavBarOption('login');
    await expect(loginPage.loginTitle, 'The login form is visible').toBeVisible();
  });

  await test.step('Sign in with the registered account', async () => {
    await loginPage.login({ email, password });
    await expect(homePage.navBar, 'The navigation bar shows the registered user as signed in').toContainText(`Logged in as ${userName}`);
  });
});
