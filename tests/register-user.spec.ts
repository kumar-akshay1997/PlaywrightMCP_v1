import { test, expect } from '@playwright/test';

test('register a new user',{tag:'@regression'}, async ({ page }) => {
  const account = {
    name: 'akshay2',
    email: 'akshaykumar09081997@gmail.com',
    password: 'Akshay@2026',
    firstName: 'Akshay',
    lastName: 'Kumar',
    company: 'Example Company',
    address: '123 Test Street',
    address2: 'Apartment 4',
    country: 'India',
    state: 'Karnataka',
    city: 'Bengaluru',
    zipcode: '560001',
    mobileNumber: '9876543210',
  };

  await page.goto('http://automationexercise.com');
  await expect(page).toHaveTitle(/Automation Exercise/);
  await expect(page.getByRole('link', { name: /Website for automation practice/ })).toBeVisible();

  await page.getByRole('link', { name: /Signup \/ Login/ }).click();
  await expect(page.getByRole('heading', { name: 'New User Signup!' })).toBeVisible();

  await page.locator('[data-qa="signup-name"]').fill(account.name);
  await page.locator('[data-qa="signup-email"]').fill(account.email);
  await page.locator('[data-qa="signup-button"]').click();

  await expect(page.getByText('Enter Account Information', { exact: false })).toBeVisible();

  await page.locator('#id_gender1').check();
  await page.locator('#name').fill(account.name);
  await page.waitForTimeout(2000); // Wait for 2 seconds to ensure the page is ready
  //await page.locator('#email').fill(account.email);
  await page.waitForTimeout(2000); // Wait for 2 seconds to ensure the page is ready
  await page.locator('#password').fill(account.password);
  await page.waitForTimeout(2000); // Wait for 2 seconds to ensure the page is ready
  await page.locator('#days').selectOption('9');
  await page.locator('#months').selectOption('8');
  await page.locator('#years').selectOption('1997');
  await page.locator('#newsletter').check();
  await page.locator('#optin').check();
await page.waitForTimeout(2000); // Wait for 2 seconds to ensure the page is ready
  await page.locator('#first_name').fill(account.firstName);
  await page.locator('#last_name').fill(account.lastName);
  await page.locator('#company').fill(account.company);
  await page.locator('#address1').fill(account.address);
  await page.locator('#address2').fill(account.address2);
  await page.locator('#country').selectOption(account.country);
  await page.locator('#state').fill(account.state);
  await page.locator('#city').fill(account.city);
  await page.locator('#zipcode').fill(account.zipcode);
  await page.locator('#mobile_number').fill(account.mobileNumber);
  await page.locator('[data-qa="create-account"]').click();

  await expect(page.getByText('Account Created!', { exact: false })).toBeVisible();
  await page.getByRole('link', { name: 'Continue' }).click();
  await expect(page.getByText(`Logged in as ${account.name}`)).toBeVisible();
});
