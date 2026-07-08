/**
 * Configuração do Cucumber.
 *
 * - require: carrega hooks, world e step definitions antes dos testes
 * - paths: localiza os arquivos .feature (cenários em Gherkin)
 * - format: exibe progresso no terminal e gera relatório HTML
 * - language: pt -> reconhece palavras-chave em português (Dado, Quando, Então)
 */
module.exports = {
  default: {
    require: ['src/support/**/*.js', 'src/steps/**/*.js'],
    paths: ['features/**/*.feature'],
    format: ['progress-bar', 'html:reports/cucumber-report.html'],
    publishQuiet: true,
    language: 'pt'
  }
};
