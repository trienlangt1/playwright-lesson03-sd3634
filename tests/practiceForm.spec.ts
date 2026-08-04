import { test, expect } from '../fixtures/pageFixtures';

test.describe('DemoQA - Practice Form Automation', () => {

  test('Scenario 1.1: Verify that the user can register student successfully with all fields filled correctly', async ({ formPage }) => {
    await formPage.navigate();

    await formPage.fillForm({
      firstName: 'Trien',
      lastName: 'Lang',
      email: 'trien.lang@mailinator.com',
      mobile: '0903934814',
      dob: '02 Jul 1992',
      subject: 'Computer Science',
      address: '366 Pham Van Dong street, Hiep Binh Chanh ward, Thu Duc city',
    });

    await formPage.selectStateAndCity('NCR', 'Delhi');

    await formPage.submit();

    await formPage.verifySubmissionSuccess();
  });

  test('Scenario 1.2: Verify that the user can register Student with mandatory fields successfully', async ({ formPage }) => {
    await formPage.navigate();

    await formPage.fillForm({
      firstName: 'Jordan',
      lastName: 'Nguyen',
      mobile: '0903934814',
      email: '' //optional
    });

    await formPage.submit();

    await formPage.verifySubmissionSuccess();
  });

});