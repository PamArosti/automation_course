/**
 * CategoriaPage - Page Object das páginas de categoria.
 *
 * Responsável por navegar até uma categoria (ex: Alimentos, Bebidas)
 * e validar se a página correta foi aberta.
 */
const { expect } = require('@playwright/test');
const BasePage = require('./BasePage');

class CategoriaPage extends BasePage {
  /**
   * Converte o nome da categoria para o slug usado na URL.
   * Ex: "Limpeza" -> "limpeza"
   */
  categorySlug(categoryName) {
    return categoryName
      .toLowerCase()
      .normalize('NFD')
      .replace(/\p{Diacritic}/gu, '');
  }

  /**
   * Retorna o link da categoria no rodapé do site.
   * Usamos .last() pois existem links duplicados (menu lateral oculto e rodapé).
   */
  categoryLink(categoryName) {
    const slug = this.categorySlug(categoryName);

    return this.page.locator(`a[href="/categoria/${slug}"]`).last();
  }

  /**
   * Rola até o link da categoria no rodapé, clica e aguarda a navegação.
   */
  async openCategory(categoryName) {
    const slug = this.categorySlug(categoryName);
    const link = this.categoryLink(categoryName);

    await link.scrollIntoViewIfNeeded();
    await link.click();
    await expect(this.page).toHaveURL(new RegExp(`/categoria/${slug}`, 'i'), { timeout: 30_000 });
  }

  /**
   * Valida se a categoria correta está aberta (URL e título da página).
   */
  async assertCategoryOpen(categoryName) {
    const slug = this.categorySlug(categoryName);

    await expect(this.page).toHaveURL(new RegExp(`/categoria/${slug}`, 'i'));
    await expect(this.page).toHaveTitle(new RegExp(`${categoryName}.*Extra Mercado`, 'i'));
  }
}

module.exports = CategoriaPage;
