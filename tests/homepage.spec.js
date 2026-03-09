import { test } from '@playwright/test';
import { HomePage } from '../pages/HomePage.js';
require('dotenv').config();

test.describe('W3Schools Homepage Tests', () => {
  let homePage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    await homePage.goto();
  });

  // ── Page Load ─────────────────────────────────────────────────────────────

  test('Test Homepage Load', async () => {
    await homePage.verifyTitle();
  });

  // ── Main Menu ─────────────────────────────────────────────────────────────

  test('Test Menu-HTML', async () => {
    await homePage.clickMenuHTML();
  });

  test('Test Menu-BOOTSTRAP', async () => {
    await homePage.clickMenuBootstrap();
  });

  test('Test Menu-PANDAS', async () => {
    await homePage.clickMenuPandas();
  });

  test('Test Menu-RUST', async () => {
    await homePage.clickMenuRust();
  });

  // ── Top Navigation ────────────────────────────────────────────────────────

  test('Test TopMenu-Tutorials', async () => {
    await homePage.clickTutorials();
  });

  test('Test TopMenu-Teachers', async () => {
    await homePage.clickTeachers();
  });

  test('Test TopMenu-Search', async () => {
    await homePage.searchFor('PHP');
  });

  test('Test TopMenu-GetCertified', async () => {
    await homePage.clickGetCertified();
  });

  test('Test TopMenu-SignInButton', async ({ page }) => {
    const newTab = await homePage.clickSignIn();
    await newTab.locator('#identifierId').fill(process.env.USERNAME);
    await newTab.getByRole('button', { name: 'Next' }).click();
    // This is working fine. No need to follow from here.
  });
});
