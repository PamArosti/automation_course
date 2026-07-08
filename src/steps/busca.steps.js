/**
 * Step Definitions - Busca de produtos
 *
 * Conecta os cenários do arquivo features/busca.feature
 * com as ações da HomePage e validações da BuscaPage.
 */
const { Then, When } = require('@cucumber/cucumber');

// Ação: preencher busca na homepage
When('pesquiso por {string}', async function (termo) {
  await this.homePage.searchFor(termo);
});

// Validações: página de resultados
Then('devo ver resultados para {string}', async function (termo) {
  await this.buscaPage.assertResultsFor(termo);
});

Then('a página deve exibir produtos relacionados a {string}', async function (termo) {
  await this.buscaPage.assertRelatedProductsVisible(termo);
});
