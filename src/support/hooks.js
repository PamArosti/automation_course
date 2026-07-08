/**
 * Hooks - Ciclo de vida do browser em cada cenário.
 *
 * BeforeAll  -> abre o browser uma vez para toda a execução
 * Before     -> cria contexto + página nova para cada cenário
 * After      -> fecha página e contexto após cada cenário
 * AfterAll   -> fecha o browser ao final de todos os testes
 */
const { After, AfterAll, Before, BeforeAll, setDefaultTimeout } = require('@cucumber/cucumber');
const { chromium } = require('playwright');

// Tempo máximo de cada step (60 segundos)
setDefaultTimeout(60_000);

let browser;

BeforeAll(async () => {
  // HEADLESS=false exibe o browser (npm run test:headed)
  const headless = process.env.HEADLESS !== 'false';

  browser = await chromium.launch({ headless });
});

Before(async function () {
  // Cada cenário roda em um contexto isolado (como uma sessão limpa)
  this.context = await browser.newContext({
    locale: 'pt-BR',
    viewport: { width: 1280, height: 720 }
  });
  this.page = await this.context.newPage();

  // Disponibiliza os Page Objects para os steps via `this`
  this.initPages();
});

After(async function () {
  await this.page?.close();
  await this.context?.close();
});

AfterAll(async () => {
  await browser?.close();
});
