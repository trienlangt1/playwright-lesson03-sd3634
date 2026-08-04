import { test as base } from '@playwright/test';
import { FormPage } from '../pages/FormPage';
import { BookStorePage } from '../pages/BookStorePage';

type MyFixtures = {
  formPage: FormPage;
  bookStorePage: BookStorePage;
};

export const test = base.extend<MyFixtures>({
  formPage: async ({ page }, use) => {
    const formPage = new FormPage(page);
    await use(formPage);
  },
  bookStorePage: async ({ page }, use) => {
    const bookStorePage = new BookStorePage(page);
    await use(bookStorePage);
  }
});

export { expect } from '@playwright/test';