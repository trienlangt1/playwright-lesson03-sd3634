import { test } from '../fixtures/pageFixtures';
const userData = require('../test-data/userData.json');

test.describe('DemoQA - Practice Form Automation', () => {
  test('Scenario 1.1: Verify that the user can register student successfully with all fields filled correctly', async ({ formPage }) => {
    const validStudent = userData.registrationForms.fullData;

    await formPage.navigate();
    await formPage.fillForm(validStudent);
    await formPage.selectStateAndCity('NCR', 'Delhi');
    await formPage.submit();
    await formPage.verifySubmissionSuccess(validStudent);
  });

  test('Scenario 1.2: Verify that the user can register Student with mandatory fields successfully', async ({ formPage }) => {
    const mandatoryStudent = userData.registrationForms.mandatoryOnly;

    await formPage.navigate();
    await formPage.fillForm(mandatoryStudent);
    await formPage.submit();
    await formPage.verifySubmissionSuccess(mandatoryStudent);
  });
});