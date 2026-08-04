import { test } from '../fixtures/pageFixtures';

test.describe('DemoQA - Book Store', () => {

  const searchKeywords = ['Design', 'design'];

  for (const keyword of searchKeywords) {
    test(`Scenario 2: Verify search for "${keyword}" returns valid results`, async ({ bookStorePage }) => {
      await bookStorePage.navigate();
      await bookStorePage.searchBook(keyword);
      await bookStorePage.verifySearchResults(keyword);
    });
  }

});