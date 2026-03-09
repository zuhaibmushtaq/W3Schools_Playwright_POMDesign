import { test, expect } from '@playwright/test';
require('dotenv').config()
async function gotoHomepage(page) {
  await page.goto(process.env.BASE_URL, {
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

test('Test TopMenu-Tutorials', async ({ page }) => {
  await gotoHomepage(page);
  await page.locator('#navbtn_tutorials').click();
  await expect(page.locator('#navbtn_tutorials')).toHaveText("Tutorials");
});

test('Test TopMenu-Teachers', async ({ page }) => {
  await gotoHomepage(page);
  await page.getByRole('link', {name: 'Teachers'}).click();
  await expect(page).toHaveURL(/academy/);
});

test('Test TopMenu-Search', async ({ page }) => {
  await gotoHomepage(page);
  await page.locator('#tnb-google-search-input').fill('PHP');
  await page.locator('#tnb-google-search-input').press('Enter');
  await expect(page).toHaveURL(/php/);
});

test('Test TopMenu-GetCertified', async ({ page }) => {
  await gotoHomepage(page);
  const [newTab] = await Promise.all([page.context().waitForEvent('page'),
  page.getByTitle('W3Schools Certificates').nth(0).click()]);
  await newTab.waitForLoadState();
  await expect(newTab).toHaveURL(/campus.w3schools.com/);
});


test('Test TopMenu-SignInButton', async ({ page }) => {
  await gotoHomepage(page);
  const [newTab] = await Promise.all([page.context().waitForEvent('page'),
  await page.locator("//div[@id='tnb-login-btn']//span[@class='button-text'][normalize-space()='Sign In']").click(),
  await page.locator("//button[@title='Google']//*[name()='svg']").click()]);
  await newTab.waitForLoadState();
  await newTab.locator('#identifierId').fill(process.env.USERNAME);
  await newTab.getByRole('button', {name: 'Next'}).click();
  //This is working fine. No need to follow from here.
});