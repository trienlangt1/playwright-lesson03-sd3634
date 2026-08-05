import { test, expect } from '../fixtures/pageFixtures';
import { LoginPage } from '../pages/LoginPage';
import { BookStorePage } from '../pages/BookStorePage';

test('Verify that the user can delete book successfully', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const bookStorePage = new BookStorePage(page);

  const username = process.env.APP_LOGIN_USERNAME;
  const password = process.env.APP_LOGIN_PASSWORD;

  if (!username || !password) {
    throw new Error(
      'APP_LOGIN_USERNAME or APP_LOGIN_PASSWORD is missing from .env'
    );
  }

  // Login
  await loginPage.goto();
  await loginPage.login(username, password);

  // Wait until Profile page is loaded
  await page.waitForURL('**/profile');

  // Search book
  await bookStorePage.searchBook('Git Pocket Guide');

  // Verify book exists before deletion
  await expect(
    page.getByText('Git Pocket Guide')
  ).toBeVisible();

  // Click Delete icon
  await page.locator('#delete-record-9781449325862 > svg').click();

  // Verify confirmation modal
  await expect(
    page.getByText('Delete Book')
  ).toBeVisible();

  // Prepare to capture browser alert
  const dialogPromise = page.waitForEvent('dialog');

  // Click OK in confirmation modal
  await page.getByRole('button', {
    name: 'OK',
    exact: true,
  }).click();

  // Verify alert message
  const dialog = await dialogPromise;

  expect(dialog.message()).toBe('Book deleted.');

  // Close alert
  await dialog.accept();

  // Verify book is removed from table
  await expect(
    page.getByText('Git Pocket Guide')
  ).not.toBeVisible();
});
``