import { expect } from '@playwright/test';

export class HomePage {
  constructor(page) {
    this.page = page;

    // Top navigation locators
    this.navTutorials = page.locator('#navbtn_tutorials');
    this.teachersLink = page.getByRole('link', { name: 'Teachers' });
    this.searchInput = page.locator('#tnb-google-search-input');
    this.getCertifiedButton = page.getByTitle('W3Schools Certificates').nth(0);
    this.signInButton = page.locator(
      "//div[@id='tnb-login-btn']//span[@class='button-text'][normalize-space()='Sign In']"
    );
    this.googleSignInButton = page.locator("//button[@title='Google']//*[name()='svg']");

    // Main menu locators
    this.menuHTML = page.getByRole('link', { name: 'HTML', exact: true }).first();
    this.menuBootstrap = page.getByRole('link', { name: 'BOOTSTRAP', exact: true }).first();
    this.menuPandas = page.getByRole('link', { name: 'PANDAS', exact: true }).first();
    this.menuRust = page.getByRole('link', { name: 'RUST', exact: true }).first();
    this.MainSearch = page.locator('#search2', {exact: true});
    this.MainSearchButton = page.locator('#learntocode_searchbtn', {exact: true});

    //HTML Page

    this.leftPanel_Home = page.getByRole('link', {name: 'HTML HOME', exact: true});
    this.leftPanel_Editors = page.getByRole('link', {name: 'HTML Editors', exact: true});
    this.leftPanel_Basic = page.locator('//*[@id="leftmenuinnerinner"]/a[4]');
    this.leftPanel_HTMLCodeChallenge = page.getByRole('link', {name: 'Code Challenge', exact: true});
    
  }

  // ── Navigation ────────────────────────────────────────────────────────────

  async goto() {
    await this.page.goto(process.env.BASE_URL, {
      waitUntil: 'domcontentloaded',
      timeout: 60_000,
    });
  }

  // ── Assertions ────────────────────────────────────────────────────────────

  async verifyTitle() {
    await expect(this.page).toHaveTitle('W3Schools Online Web Tutorials');
  }

  // ── Main Menu Actions ─────────────────────────────────────────────────────

  async clickMenuHTML() {
    await this.menuHTML.click();
    await expect(this.page).toHaveURL(/\/html\/default\.asp/);
  }

  async clickMenuBootstrap() {
    await this.menuBootstrap.click();
    await expect(this.page).toHaveURL(/bootstrap/);
  }

  async clickMenuPandas() {
    await this.menuPandas.click();
    await expect(this.page).toHaveURL(/\/pandas\/default\.asp/);
  }

  async clickMenuRust() {
    await this.menuRust.click();
    await expect(this.page).toHaveURL(/rust/);
  }

  // ── Top Navigation Actions ────────────────────────────────────────────────

  async clickTutorials() {
    await this.navTutorials.click();
    await expect(this.navTutorials).toHaveText('Tutorials');
  }

  async clickTeachers() {
    await this.teachersLink.click();
    await expect(this.page).toHaveURL(/academy/);
  }

  async searchFor(query) {
    await this.searchInput.fill(query);
    await this.searchInput.press('Enter');
    await expect(this.page).toHaveURL(new RegExp(query.toLowerCase()));
  }

  async clickGetCertified() {
    const [newTab] = await Promise.all([
      this.page.context().waitForEvent('page'),
      this.getCertifiedButton.click(),
    ]);
    await newTab.waitForLoadState();
    await expect(newTab).toHaveURL(/campus.w3schools.com/);
    return newTab;
  }

  async clickSignIn() {
    const [newTab] = await Promise.all([
      this.page.context().waitForEvent('page'),
      this.signInButton.click(),
      this.googleSignInButton.click(),
    ]);
    await newTab.waitForLoadState();
    return newTab;
  }

  //------------------Main Search-------------------------------------------------------
  async Main_Search(){

    await this.MainSearch.fill('AWS');
    await this.MainSearchButton.click();
    await expect(this.page).toHaveTitle(/AWS/);
  }

  //--------------------------HTML Page----------------------------------------------------

  async HTMLPage(){
    await this.clickMenuHTML();
    await this.leftPanel_Home.click();
    await expect(this.page).toHaveURL(/default/);

    await this.leftPanel_Editors.click();
    await expect(this.page).toHaveURL(/html_editors/);

    await this.leftPanel_Basic.click();
    await expect(this.page).toHaveURL(/html_basic/);

    await this.leftPanel_HTMLCodeChallenge.click();
    await expect(this.page).toHaveURL(/html_challenges_basic/);
  }
}
