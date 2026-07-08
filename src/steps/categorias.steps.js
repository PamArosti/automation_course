/**
 * Step Definitions - Navegação por categorias
 *
 * Conecta os cenários do arquivo features/categorias.feature
 * com as ações e validações da CategoriaPage.
 */
const { Then, When } = require('@cucumber/cucumber');

// Ação: clicar na categoria no rodapé do site
When('acesso a categoria {string}', async function (categoria) {
  await this.categoriaPage.openCategory(categoria);
});

// Validação: confirmar que a categoria correta foi aberta
Then('a categoria {string} deve estar aberta', async function (categoria) {
  await this.categoriaPage.assertCategoryOpen(categoria);
});
