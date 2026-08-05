import { expect, Page } from '@playwright/test';

export class ProfilePage {
  constructor(private page: Page) {}

  async searchBook(bookName: string) {
    await this.page.getByPlaceholder('Type to search').fill(bookName);
  }

  async deleteBook(bookName: string) {
    const row = this.page.locator('.rt-tr-group')
      .filter({ hasText: bookName });

    await row.locator('[title="Delete"]').click();
  }

  async confirmDelete() {
    this.page.once('dialog', async dialog => {
      await dialog.accept();
    });
  }

  async verifyBookDeleted(bookName: string) {
    await expect(
      this.page.getByText(bookName)
    ).not.toBeVisible();
  }
}