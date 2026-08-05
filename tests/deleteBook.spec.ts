import { test } from '../fixtures/pageFixtures';
import { LoginPage } from '../pages/LoginPage';
import { BookStorePage } from '../pages/BookStorePage';
import { ProfilePage } from '../pages/ProfilePage';

const userData = require('../test-data/userData.json');

test('Verify that the user can delete book successfully', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const bookStorePage = new BookStorePage(page);
  const profilePage = new ProfilePage(page);
  const bookName = userData.bookToDelete;

  const username = process.env.APP_LOGIN_USERNAME;
  const password = process.env.APP_LOGIN_PASSWORD;

  if (!username || !password) {
    throw new Error(
      'APP_LOGIN_USERNAME or APP_LOGIN_PASSWORD is missing from .env'
    );
  }

  await loginPage.goto();
  await loginPage.login(username, password);
  await page.waitForURL('**/profile');

  // Add the book first so the profile page has a valid item to delete.
  await bookStorePage.navigate();
  await bookStorePage.searchBook(bookName);
  await bookStorePage.addBookToCollection(bookName);

  // Then verify and delete the exact book from the profile collection.
  await profilePage.navigate();
  await profilePage.searchBook(bookName);
  await profilePage.verifyBookVisible(bookName);
  await profilePage.deleteBook(bookName);
  await profilePage.confirmDelete();
  await profilePage.verifyBookDeleted(bookName);
});
``