import { Page, Locator, expect } from '@playwright/test';

export class FormPage {
  readonly page: Page;

  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly emailInput: Locator;
  readonly genderMaleRadio: Locator;
  readonly mobileInput: Locator;
  readonly dobInput: Locator;
  readonly subjectInput: Locator;
  readonly hobbiesCheckbox: Locator;
  readonly currentAddressInput: Locator;
  readonly stateSelection: Locator;
  readonly citySelection: Locator;
  readonly submitButton: Locator;
  readonly modalTitle: Locator;
  readonly modalBody: Locator;

  constructor(page: Page) {
    this.page = page;

    this.firstNameInput = page.getByPlaceholder('First Name');
    this.lastNameInput = page.getByPlaceholder('Last Name');
    this.emailInput = page.locator('#userEmail');
    this.genderMaleRadio = page.getByRole('radio', { name: 'Male' });
    this.mobileInput = page.getByPlaceholder('Mobile Number');
    this.dobInput = page.locator('#dateOfBirthInput');
    this.subjectInput = page.locator('#subjectsInput');
    this.hobbiesCheckbox = page.getByRole('checkbox', { name: 'Sports' });
    this.currentAddressInput = page.locator('#currentAddress');
    this.stateSelection = page.locator('#state');
    this.citySelection = page.locator('#city');
    this.submitButton = page.locator('#submit');
    this.modalTitle = page.locator('#example-modal-sizes-title-lg');
    this.modalBody = page.locator('.modal-body');
  }

  async navigate() {
    await this.page.goto(
      'https://demoqa.com/automation-practice-form',
      {
        waitUntil: 'domcontentloaded',
      }
    );
  }

  async fillForm(formData: {
    firstName: string;
    lastName: string;
    email: string;
    mobile: string;
    dob?: string;
    subject?: string;
    address?: string;
  }) {
    // Keep each form field handling in one place so the test data stays readable and consistent.
    await this.firstNameInput.fill(formData.firstName);
    await this.lastNameInput.fill(formData.lastName);
    await this.emailInput.fill(formData.email);

    await this.page.locator('label[for="gender-radio-1"]').click();
    await this.mobileInput.fill(formData.mobile);

    if (formData.dob) {
      await this.dobInput.evaluate((el) =>
        el.removeAttribute('readonly')
      );

      await this.dobInput.fill(formData.dob);
    }

    if (formData.subject) {
      await this.subjectInput.fill(formData.subject);
      await this.subjectInput.press('Enter');
    }

    await this.page.locator('label[for="hobbies-checkbox-1"]').click();

    if (formData.address) {
      await this.currentAddressInput.fill(formData.address);
    }
  }

  async selectStateAndCity(state: string, city: string) {
    await this.stateSelection.click();
    await this.page.locator('#react-select-3-input').fill(state);
    await this.page.keyboard.press('Enter');

    await this.citySelection.click();
    await this.page.locator('#react-select-4-input').fill(city);
    await this.page.keyboard.press('Enter');
  }

  async submit() {
    await this.submitButton.scrollIntoViewIfNeeded();
    await this.submitButton.click();
  }

  private formatDobForModal(dob: string): string {
    const match = dob.match(/^(\d{1,2})\s+([A-Za-z]{3})\s+(\d{4})$/i);

    if (!match) {
      return dob;
    }

    const [, day, monthShort, year] = match;
    const monthMap: Record<string, string> = {
      Jan: 'January',
      Feb: 'February',
      Mar: 'March',
      Apr: 'April',
      May: 'May',
      Jun: 'June',
      Jul: 'July',
      Aug: 'August',
      Sep: 'September',
      Oct: 'October',
      Nov: 'November',
      Dec: 'December',
    };

    return `${day} ${monthMap[monthShort[0].toUpperCase() + monthShort.slice(1).toLowerCase()] || monthShort},${year}`;
  }

  async verifySubmissionSuccess(formData: {
    firstName: string;
    lastName: string;
    email?: string;
    mobile: string;
    dob?: string;
    subject?: string;
    address?: string;
  }) {
    await expect(this.modalTitle).toBeVisible();
    await expect(this.modalTitle).toHaveText('Thanks for submitting the form');
    await expect(this.modalBody).toBeVisible();

    const verifyModalRow = async (label: string, value: string) => {
      await expect(
        this.modalBody.locator('tr', {
          hasText: label,
        }),
      ).toContainText(value);
    };

    await verifyModalRow('Student Name', `${formData.firstName} ${formData.lastName}`);

    if (formData.email) {
      await verifyModalRow('Student Email', formData.email);
    }

    await verifyModalRow('Mobile', formData.mobile);

    if (formData.dob) {
      await verifyModalRow('Date of Birth', this.formatDobForModal(formData.dob));
    }

    if (formData.subject) {
      await verifyModalRow('Subjects', formData.subject);
    }

    if (formData.address) {
      await verifyModalRow('Address', formData.address);
    }
  }
}