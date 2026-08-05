import { expect, Locator, Page } from '@playwright/test';

export class ProfilePage {
  readonly page: Page;
  readonly searchBox: Locator;
  readonly deleteModalConfirmButton: Locator;

  constructor(page: Page) {
    this.page = page;

    this.searchBox = page.getByPlaceholder('Type to search');

    this.deleteModalConfirmButton = page.getByRole('button', {
      name: 'OK',
      exact: true,
    });
  }

  async navigate() {
    await this.page.goto('https://demoqa.com/profile', {
      waitUntil: 'domcontentloaded',
    });

    await expect(this.searchBox).toBeVisible();
  }

  async getBookLink(bookName: string): Promise<Locator> {
    return this.page.getByRole('link', {
      name: bookName,
      exact: true,
    });
  }

  async getBookRow(bookName: string): Promise<Locator> {
    // Match the row by its book title link so the delete action is connected to the correct record.
    const bookLink = await this.getBookLink(bookName);

    return this.page.getByRole('row').filter({
      has: bookLink,
    });
  }

  async searchBook(bookName: string) {
    await this.searchBox.fill(bookName);

    // Wait for the filtered result to appear instead of using an arbitrary sleep.
    await expect(
      this.page.getByRole('link', {
        name: bookName,
        exact: true,
      }),
    ).toBeVisible();
  }

  async verifyBookVisible(bookName: string) {
    await expect(
      this.page.getByRole('link', {
        name: bookName,
        exact: true,
      }),
    ).toBeVisible();
  }

  async deleteBook(bookName: string) {
    const row = await this.getBookRow(bookName);

    await expect(row).toBeVisible({ timeout: 15000 });

    await row.getByRole('img').last().click();
  }

  async confirmDelete() {
    await expect(this.deleteModalConfirmButton).toBeVisible();

    const dialogPromise = this.page.waitForEvent('dialog');

    await this.deleteModalConfirmButton.click();

    const dialog = await dialogPromise;

    expect(dialog.message()).toBe('Book deleted.');

    await dialog.accept();
  }

  async verifyBookDeleted(bookName: string) {
    await expect(
      this.page.getByRole('link', {
        name: bookName,
        exact: true,
      }),
    ).toHaveCount(0);
  }
}