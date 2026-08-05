import { test as base, Page } from '@playwright/test';

import { FormPage } from '../pages/FormPage';
import { BookStorePage } from '../pages/BookStorePage';
import { LoginPage } from '../pages/LoginPage';

type MyFixtures = {
  formPage: FormPage;
  bookStorePage: BookStorePage;
  loggedInPage: Page;
};

export const test = base.extend<MyFixtures>({
  formPage: async ({ page }, use) => {
    const formPage = new FormPage(page);
    await use(formPage);
  },

  loggedInPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();

    await loginPage.login(
      process.env.APP_LOGIN_USERNAME!,
      process.env.APP_LOGIN_PASSWORD!
    );

    await use(page);
  },

  bookStorePage: async ({ page }, use) => {
    const bookStorePage = new BookStorePage(page);
    await use(bookStorePage);
  },
});

export { expect } from '@playwright/test';
