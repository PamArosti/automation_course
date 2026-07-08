/**
 * BuscaPage - Page Object da tela de resultados de busca.
 *
 * Responsável por validar o que aparece após pesquisar um produto.
 * A ação de buscar em si fica na HomePage (searchFor), pois começa na homepage.
 */
const { expect } = require('@playwright/test');
const BasePage = require('./BasePage');

class BuscaPage extends BasePage {
  /**
   * Valida URL e título da página de resultados.
   * Ex: URL com "busca?terms=arroz" e título contendo "arroz"
   */
  async assertResultsFor(term) {
    await expect(this.page).toHaveURL(new RegExp(`busca\\?terms=${term}`, 'i'));
    await expect(this.page).toHaveTitle(new RegExp(term, 'i'));
  }

  /**
   * Valida se existem produtos visíveis relacionados ao termo buscado.
   * O filtro 'visible=true' ignora elementos ocultos (ex: breadcrumb no menu).
   */
  async assertRelatedProductsVisible(term) {
    const relatedProducts = this.page.getByText(new RegExp(term, 'i')).locator('visible=true');

    await expect(relatedProducts.first()).toBeVisible();
  }
}

module.exports = BuscaPage;
