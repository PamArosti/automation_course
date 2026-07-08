/**
 * BasePage - Classe pai de todos os Page Objects.
 *
 * Centraliza ações e validações comuns a qualquer tela do site.
 * As demais páginas (HomePage, BuscaPage, etc.) herdam desta classe
 * para reutilizar código e evitar duplicação.
 */
const { expect } = require('@playwright/test');

class BasePage {
  constructor(page) {
    // Instância do Playwright que representa a aba do navegador
    this.page = page;
  }

  /**
   * Navega para uma URL e aguarda o DOM carregar.
   * @param {string} url - Endereço completo da página
   */
  async goto(url) {
    await this.page.goto(url, {
      waitUntil: 'domcontentloaded',
      timeout: 60_000
    });
  }

  /**
   * Aceita o banner de cookies, se ele estiver visível.
   * Usa verificação condicional para não quebrar quando o banner não aparece.
   */
  async acceptCookiesIfVisible() {
    const cookieButton = this.page.getByRole('button', { name: /estou ciente/i });

    if (await cookieButton.isVisible().catch(() => false)) {
      await cookieButton.click();
    }
  }

  /** Valida se o título da aba contém o texto informado */
  async assertTitleContains(text) {
    await expect(this.page).toHaveTitle(new RegExp(text, 'i'));
  }

  /** Valida se a URL atual contém o texto informado */
  async assertUrlContains(text) {
    await expect(this.page).toHaveURL(new RegExp(text, 'i'));
  }

  /**
   * Valida se a página exibe a contagem de produtos (ex: "102 produtos").
   * Usado em buscas e páginas de categoria.
   */
  async assertProductsListed() {
    const productsLabel = this.page.getByText(/\d+\s+produtos/i).first();

    await expect(productsLabel).toBeVisible();
  }
}

module.exports = BasePage;
