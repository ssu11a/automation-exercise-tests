import { test, expect, regressionTestDetails } from '@fixtures';
import { createRegisterUserData } from '@testData';

test.beforeEach(async ({ homePage, loginPage }) => {
  await test.step('Open the home page', async () => {
    await homePage.goto();
    await expect(homePage.logo, 'The home page logo is visible').toBeVisible();
  });

  await test.step('Open the login page', async () => {
    await homePage.openNavBarOption('login');
    await expect(loginPage.loginTitle, 'The login heading is visible').toBeVisible();
    await expect(loginPage.signupTitle, 'The signup heading is visible').toBeVisible();
  });
});

test.describe('User registration', () => {
  test('Register user', regressionTestDetails('@auth'), async ({
    homePage,
    loginPage,
    signupPage,
    accountCreatedPage,
    accountDeletedPage,
    disposableAccounts
  }) => {
    const { userName, email, signupForm } = createRegisterUserData();
    disposableAccounts.track({ email, password: signupForm.accountInfo.password });

    await test.step('Start registration with a new user', async () => {
      await loginPage.signUp({ userName, email });
      await expect(
        signupPage.accountInfoFormTitle,
        'The account information form heading is visible'
      ).toBeVisible();
    });

    await test.step('Fill in the registration form', async () => {
      await signupPage.fillSignupForm(signupForm);
    });

    await test.step('Create the account', async () => {
      await signupPage.submitSignupForm();
      await expect(
        accountCreatedPage.accountCreatedTitle,
        'The account creation confirmation is visible'
      ).toBeVisible();
    });

    await test.step('Continue as the registered user', async () => {
      await accountCreatedPage.continueToHomePage();
      await expect(
        homePage.navBar,
        'The navigation bar shows the new user as logged in'
      ).toContainText(`Logged in as ${userName}`);
    });

    await test.step('Delete the account', async () => {
      await homePage.openNavBarOption('deleteAccount');
      await expect(
        accountDeletedPage.accountDeletedTitle,
        'The account deletion confirmation is visible'
      ).toBeVisible();
    });
  });

  test('Register User with existing email', regressionTestDetails('@auth'), async ({
    loginPage,
    registeredUser
  }) => {
    const { email } = registeredUser;

    await test.step('Signup with already registered email address', async () => {
      await loginPage.signUp({ userName: 'userName', email });
      await expect(
        loginPage.emailExistSpan,
        'A message states that the email address is already registered'
      ).toBeVisible();
    });
  });
});

test.describe('User authentication', () => {
  test('Login User with correct email and password', regressionTestDetails('@auth'), async ({
    homePage,
    loginPage,
    registeredUser
  }) => {
    const { userName, email, password } = registeredUser;

    await test.step('Log in with the registered account', async () => {
      await loginPage.login({ email, password });
      await expect(
        homePage.navBar,
        'The navigation bar shows the registered user as logged in'
      ).toContainText(`Logged in as ${userName}`);
    });
  });

  test('Login User with incorrect email and password', regressionTestDetails('@auth'), async ({
    loginPage
  }) => {
    await test.step('Enter an incorrect email address and password, then submit the login form', async () => {
      await loginPage.login({
        email: 'incorrect@example.com',
        password: 'incorrect'
      });
      await expect(
        loginPage.invalidSpan,
        'An error indicates that the email address or password is incorrect'
      ).toBeVisible();
    });
  });

  test('Logout User', regressionTestDetails('@auth'), async ({
    homePage,
    loginPage,
    registeredUser
  }) => {
    const { userName, email, password } = registeredUser;

    await test.step('Log in with the registered account', async () => {
      await loginPage.login({ email, password });
      await expect(
        homePage.navBar,
        'The navigation bar shows the registered user as logged in'
      ).toContainText(`Logged in as ${userName}`);
    });

    await test.step('Log out', async () => {
      await homePage.openNavBarOption('logout');
      await expect(loginPage.loginTitle, 'The login heading is visible again').toBeVisible();
    });
  });
});
