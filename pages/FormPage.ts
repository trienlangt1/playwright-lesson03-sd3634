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

  constructor(page: Page) {
    this.page = page;

    // First Name & Last Name
    this.firstNameInput = page.getByPlaceholder('First Name');
    this.lastNameInput = page.getByPlaceholder('Last Name');

    // Email
    this.emailInput = page.locator('#userEmail');

    // Gender
    this.genderMaleRadio = page.getByRole('radio', { name: 'Male' });

    // Mobile
    this.mobileInput = page.getByPlaceholder('Mobile Number');

    // Date of Birth
    this.dobInput = page.locator('#dateOfBirthInput');

    // Subjects
    this.subjectInput = page.locator('#subjectsInput');

    // Hobbies
    this.hobbiesCheckbox = page.getByRole('checkbox', { name: 'Sports' });

    // Address
    this.currentAddressInput = page.locator('#currentAddress');

    // State & City
    this.stateSelection = page.locator('#state');
    this.citySelection = page.locator('#city');

    // Submit
    this.submitButton = page.locator('#submit');

    // Success Modal
    this.modalTitle = page.locator('#example-modal-sizes-title-lg');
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
    await this.firstNameInput.fill(formData.firstName);
    await this.lastNameInput.fill(formData.lastName);
    await this.emailInput.fill(formData.email);

    // Gender (required)
    await this.page.locator('label[for="gender-radio-1"]').click();

    await this.mobileInput.fill(formData.mobile);

    if (formData.dob) {
      // Remove readonly before filling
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
    // State
    await this.stateSelection.click();
    await this.page.locator('#react-select-3-input').fill(state);
    await this.page.keyboard.press('Enter');

    // City
    await this.citySelection.click();
    await this.page.locator('#react-select-4-input').fill(city);
    await this.page.keyboard.press('Enter');
  }

  async submit() {
    await this.submitButton.scrollIntoViewIfNeeded();
    await this.submitButton.click();
  }

  async verifySubmissionSuccess() {
    await expect(this.modalTitle).toBeVisible();
    await expect(this.modalTitle).toHaveText(
      'Thanks for submitting the form'
    );
  }
}