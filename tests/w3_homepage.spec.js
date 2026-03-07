import { test, expect } from '@playwright/test';

async function gotoHomepage(page) {
  await page.goto('https://www.w3schools.com/', {
    waitUntil: 'domcontentloaded',
    timeout: 60_000,
  });
}

test('Test Homepage Load', async ({ page }) => {
  await gotoHomepage(page);
  await expect(page).toHaveTitle('W3Schools Online Web Tutorials');
});

test('Test Menu-HTML', async ({ page }) => {
  await gotoHomepage(page);
  await page.getByRole('link', { name: 'HTML', exact: true }).first().click();
  await expect(page).toHaveURL(/\/html\/default\.asp/);
});

test('Test Menu-BOOTSTRAP', async ({ page }) => {
  await gotoHomepage(page);
  await page.getByRole('link', { name: 'BOOTSTRAP', exact: true }).first().click();
  await expect(page).toHaveURL(/bootstrap/);
});

test('Test Menu-PANDAS', async ({ page }) => {
  await gotoHomepage(page);
  await page.getByRole('link', { name: 'PANDAS', exact: true }).first().click();
  await expect(page).toHaveURL(/\/pandas\/default\.asp/);
});

test('Test Menu-RUST', async ({ page }) => {
  await gotoHomepage(page);
  await page.getByRole('link', { name: 'RUST', exact: true }).first().click();
  await expect(page).toHaveURL(/rust/);
});
