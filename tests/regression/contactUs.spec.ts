import { resolve } from 'node:path';
import { test, expect, regressionTestDetails } from '@fixtures';
import { createContactUsData } from '@testData';

const CONTACT_US_ATTACHMENT = resolve(
  __dirname,
  '../../testData/attachments/contactUsFile.txt'
);

test('Contact Us Form', regressionTestDetails('@support'), async ({
  homePage,
  contactUsPage
}) => {
  const data = createContactUsData();

  await test.step('Open the home page', async () => {
    await homePage.goto();
    await expect(homePage.logo, 'The home page logo is visible').toBeVisible();
  });

  await test.step('Open the contact us page', async () => {
    await homePage.openNavBarOption('contactUs');
  });

  await test.step('Fill in the contact us form', async () => {
    await contactUsPage.fillContactUsForm(data);
  });

  await test.step('Upload an attachment', async () => {
    await contactUsPage.uploadAttachment(CONTACT_US_ATTACHMENT);
    await expect(contactUsPage.uploadFileInput, 'The selected attachment is contactUsFile.txt').toHaveValue(
      /contactUsFile\.txt$/
    );
  });

  await test.step('Submit the contact us form', async () => {
    await contactUsPage.submitContactUsForm();
    await expect(contactUsPage.successSubmit, 'The form submission confirmation is visible').toBeVisible();
  });

  await test.step('Return to home page', async () => {
    await contactUsPage.returnToHomePage();
    await expect(homePage.sliderCarousel, 'The home page carousel is visible').toBeVisible();
  });
});
