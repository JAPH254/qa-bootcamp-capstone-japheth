import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/home.page';

test('TS-01 - Search using a valid partial product name', async ({ page }) => {
  const homePage = new HomePage(page);
  await homePage.navigate();
  await homePage.searchFor('pliers');
  
  await expect(homePage.productNames).toHaveCount(4);
  
  const productNames = await homePage.getProductNames();
  for (const productName of productNames) {
  expect(productName.toLowerCase()).toContain('pliers');
}
});
