/**
 * Step Definitions - Homepage
 *
 * Cada função abaixo mapeia uma linha do arquivo .feature (Gherkin)
 * para uma chamada no Page Object correspondente.
 *
 * Regra: os steps NÃO devem conter lógica de automação.
 * Eles apenas delegam para os Page Objects.
 */
const { Given, Then, When } = require('@cucumber/cucumber');

// --- Given: pré-condições do cenário ---

Given('que acesso o site {string}', async function (url) {
  await this.homePage.open(url);
});

// --- When: ações do usuário ---

When('aceito os cookies se exibidos', async function () {
  await this.homePage.acceptCookiesIfVisible();
});

// --- Then: validações (asserts) ---

Then('a página deve conter o título com {string}', async function (texto) {
  await this.homePage.assertTitleContains(texto);
});

Then('a url deve conter {string}', async function (texto) {
  await this.homePage.assertUrlContains(texto);
});

Then('devo ver o logo do Extra Mercado', async function () {
  await this.homePage.assertLogoVisible();
});

Then('devo ver o campo de busca', async function () {
  await this.homePage.assertSearchFieldVisible();
});

Then('devo ver o botão {string}', async function (nomeBotao) {
  await this.homePage.assertButtonVisible(nomeBotao);
});

Then('devo ver o texto {string}', async function (texto) {
  await this.homePage.assertTextVisible(texto);
});

Then('devo ver o link {string}', async function (nomeLink) {
  await this.homePage.assertLinkVisible(nomeLink);
});

Then('devo ver a categoria {string}', async function (categoria) {
  await this.homePage.assertCategoryVisible(categoria);
});

// Assert compartilhado entre busca e categorias
Then('devo ver produtos listados', async function () {
  await this.homePage.assertProductsListed();
});
