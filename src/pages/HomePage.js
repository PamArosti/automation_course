/**
 * HomePage - Page Object da página inicial do Extra Mercado.
 *
 * Responsável por:
 * - Mapear os elementos visíveis na homepage (logo, busca, categorias)
 * - Executar ações como abrir o site e realizar buscas
 * - Validar elementos da tela inicial
 */
const { expect } = require('@playwright/test');
const BasePage = require('./BasePage');

class HomePage extends BasePage {
  // --- Locators (seletores dos elementos da página) ---
  // Usamos getters para criar os locators sob demanda, sempre com a page atual

  get logo() {
    return this.page.getByRole('img', { name: /logo extra mercado/i }).first();
  }

  get searchField() {
    return this.page.getByPlaceholder(/busque usando vírgula/i);
  }

  get searchButton() {
    return this.page.getByRole('button', { name: /buscar/i }).first();
  }

  // --- Ações (interações com a página) ---

  /** Abre a homepage do site */
  async open(url) {
    await this.goto(url);
  }

  /**
   * Preenche o campo de busca e clica em BUSCAR.
   * Aguarda a navegação para a URL de resultados.
   * @param {string} term - Termo a ser pesquisado (ex: "arroz")
   */
  async searchFor(term) {
    await this.searchField.fill(term);
    await this.searchButton.click();
    await this.page.waitForURL(/busca\?terms=/i, { timeout: 30_000 });
  }

  // --- Asserts (validações da homepage) ---

  async assertLogoVisible() {
    await expect(this.logo).toBeVisible();
  }

  async assertSearchFieldVisible() {
    await expect(this.searchField).toBeVisible();
  }

  async assertButtonVisible(buttonName) {
    const button = this.page.getByRole('button', { name: new RegExp(buttonName, 'i') }).first();

    await expect(button).toBeVisible();
  }

  async assertTextVisible(text) {
    const element = this.page.getByText(text, { exact: true }).first();

    await expect(element).toBeVisible();
  }

  async assertLinkVisible(linkName) {
    const link = this.page.getByRole('link', { name: new RegExp(linkName, 'i') }).first();

    await expect(link).toBeVisible();
  }

  async assertCategoryVisible(categoryName) {
    const category = this.page.getByText(categoryName, { exact: true }).first();

    await expect(category).toBeVisible();
  }
}

module.exports = HomePage;
