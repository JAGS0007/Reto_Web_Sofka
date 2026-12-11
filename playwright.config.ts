import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();

const IS_CI = !!process.env.CI;

/** Navegador instalado en el equipo: chrome por defecto. Tambien admite msedge o chromium. */
const BROWSER_CHANNEL = process.env.BROWSER_CHANNEL || 'chrome';

/** Pausa en milisegundos antes de cada accion, para seguir la prueba a simple vista. */
const SLOW_MO = Number(process.env.SLOW_MO || 1000);

export default defineConfig({
  testDir: './tests',
  outputDir: './test-results',

  /* Un escenario a la vez, para ver una sola ventana en pantalla. */
  fullyParallel: false,
  workers: 1,
  retries: IS_CI ? 2 : 0,
  forbidOnly: IS_CI,
  timeout: 180_000,
  expect: { timeout: 10_000 },

  reporter: [
    ['list'],
    ['html', { outputFolder: 'reportes/html', open: 'never' }],
    ['junit', { outputFile: 'reportes/junit/resultados.xml' }],
  ],

  use: {
    ...devices['Desktop Chrome'],
    channel: BROWSER_CHANNEL,
    baseURL: process.env.BASE_URL || 'https://www.saucedemo.com/',
    headless: false,
    launchOptions: { slowMo: SLOW_MO },
    testIdAttribute: 'data-test',

    /* Captura adicional si un escenario falla; las de cada paso las toma el fixture `evidencia`. */
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
});
