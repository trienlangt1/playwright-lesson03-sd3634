import { test, expect } from '../fixtures/pageFixtures';
import { LoginPage } from '../pages/LoginPage';
import { BookStorePage } from '../pages/BookStorePage';

test('Verify that the user can delete book successfully', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const bookStorePage = new BookStorePage(page);

  const username = process.env.APP_LOGIN_USERNAME;
  const password = process.env.APP_LOGIN_PASSWORD;

  if (!username || !password) {
    throw new Error('APP_LOGIN_USERNAME or APP_LOGIN_PASSWORD is missing from .env');
  }

  await loginPage.goto();

  await loginPage.login(username, password);

  await page.waitForURL('**/profile');

  await bookStorePage.searchBook('Git Pocket Guide');

  page.once('dialog', async dialog => {
    await dialog.accept();
  });

});