import { expect, Locator, Page } from '@playwright/test';

export class BookStorePage {
  readonly page: Page;
  readonly searchBox: Locator;
  readonly bookRows: Locator;
  readonly bookTitleLinks: Locator;
  readonly addToCollectionButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchBox = page.getByPlaceholder('Type to search');
    this.bookRows = page.locator('.rt-tbody .rt-tr-group');
    this.bookTitleLinks = page.locator('.rt-tbody .rt-tr-group a, span[id^="see-book-"]');
    this.addToCollectionButton = page.getByRole('button', {
      name: /Add To Your Collection/i,
    });
  }

  async navigate() {
    await this.page.goto('https://demoqa.com/books', {
      waitUntil: 'domcontentloaded',
    });
  }

  async getBookRow(bookName: string) {
    return this.bookRows.filter({ hasText: bookName }).first();
  }

  async getBookLink(bookName: string) {
    return this.bookTitleLinks.filter({ hasText: bookName }).first();
  }

  async searchBook(keyword: string) {
    await this.searchBox.fill(keyword);
  }

  async addBookToCollection(bookName: string) {
    // DemoQA renders the add button on the book detail page, not inside the search table row.
    // We open the matched book first so the button is available and stable.
    const bookLink = await this.getBookLink(bookName);
    await expect(bookLink).toBeVisible();
    await bookLink.click();

    const addButton = this.page.getByRole('button', {
      name: /Add To Your Collection|Already Added/i,
    });

    await expect(addButton).toBeVisible({ timeout: 10000 });

    const buttonText = (await addButton.textContent()) ?? '';
    if (buttonText.toLowerCase().includes('already added')) {
      return;
    }

    const dialogPromise = this.page.waitForEvent('dialog', { timeout: 5000 }).catch(() => null);
    await addButton.click();

    const dialog = await dialogPromise;
    if (dialog) {
      const dialogMessage = dialog.message();
      expect(dialogMessage).toMatch(/Book added to your collection\.|Book already present in the your collection!/i);
      await dialog.accept();
    }
  }

  async verifySearchResults(keyword: string) {
    const keywordRegex = new RegExp(keyword, 'i');
    const results = await this.bookTitleLinks.all();

    expect(results.length).toBeGreaterThan(0);

    for (const result of results) {
      await expect(result).toContainText(keywordRegex);
    }
  }
}