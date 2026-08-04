import { expect, Locator, Page } from '@playwright/test';

export class BookStorePage {
  readonly page: Page;
  readonly searchBox: Locator;
  readonly bookTitleLinks: Locator;

  constructor(page: Page) {
    this.page = page;
    // Prefer user-facing role locators
    this.searchBox = page.getByPlaceholder('Type to search');
    // Target link elements in table cells that represent book titles
    this.bookTitleLinks = page.locator('.rt-tbody .rt-tr-group a, span[id^="see-book-"]');
  }

  async navigate() {
    await this.page.goto('https://demoqa.com/books', {
      waitUntil: 'domcontentloaded',
    });
  }

  async searchBook(keyword: string) {
    await this.searchBox.fill(keyword);
  }

  async verifySearchResults(keyword: string) {
    const keywordRegex = new RegExp(keyword, 'i');

    // 1. Ensure search results have loaded and at least one is visible
    await expect(this.bookTitleLinks.first()).toBeVisible();

    // 2. Filter links to only those containing the keyword
    const matchingLinks = this.bookTitleLinks.filter({ hasText: keywordRegex });

    // 3. Web-first assertion: Check that EVERY visible result matches the search term
    // (Total visible results === Total results matching the keyword)
    await expect(matchingLinks).toHaveCount(await this.bookTitleLinks.count());
  }
}