/**
 * World - Contexto compartilhado entre os steps de cada cenário.
 *
 * O Cucumber cria uma instância desta classe para cada cenário.
 * Aqui disponibilizamos o browser (page) e os Page Objects,
 * para que os steps acessem via `this.homePage`, `this.buscaPage`, etc.
 */
const { setWorldConstructor, World } = require('@cucumber/cucumber');
const HomePage = require('../pages/HomePage');
const BuscaPage = require('../pages/BuscaPage');
const CategoriaPage = require('../pages/CategoriaPage');

class CustomWorld extends World {
  constructor(options) {
    super(options);

    // Serão preenchidos no hook Before (hooks.js)
    this.context = null;
    this.page = null;
    this.homePage = null;
    this.buscaPage = null;
    this.categoriaPage = null;
  }

  /**
   * Instancia os Page Objects após a page do Playwright estar pronta.
   * Chamado automaticamente no hook Before de cada cenário.
   */
  initPages() {
    this.homePage = new HomePage(this.page);
    this.buscaPage = new BuscaPage(this.page);
    this.categoriaPage = new CategoriaPage(this.page);
  }
}

// Registra nossa classe como o World padrão do Cucumber
setWorldConstructor(CustomWorld);

module.exports = { CustomWorld };
