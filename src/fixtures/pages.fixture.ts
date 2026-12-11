import fs from 'node:fs';
import path from 'node:path';
import { test as base } from '@playwright/test';
import { CartPage } from '../pages/CartPage';
import { CheckoutCompletePage } from '../pages/CheckoutCompletePage';
import { CheckoutInformationPage } from '../pages/CheckoutInformationPage';
import { CheckoutOverviewPage } from '../pages/CheckoutOverviewPage';
import { InventoryPage } from '../pages/InventoryPage';
import { LoginPage } from '../pages/LoginPage';

type Fixtures = {
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
  cartPage: CartPage;
  checkoutInformationPage: CheckoutInformationPage;
  checkoutOverviewPage: CheckoutOverviewPage;
  checkoutCompletePage: CheckoutCompletePage;
  /** Captura la pantalla, la guarda en reportes/capturas y la adjunta al reporte. */
  evidencia: (nombre: string) => Promise<void>;
};

/** Entrega a las pruebas las page objects ya construidas. */
export const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  inventoryPage: async ({ page }, use) => use(new InventoryPage(page)),
  cartPage: async ({ page }, use) => use(new CartPage(page)),
  checkoutInformationPage: async ({ page }, use) => use(new CheckoutInformationPage(page)),
  checkoutOverviewPage: async ({ page }, use) => use(new CheckoutOverviewPage(page)),
  checkoutCompletePage: async ({ page }, use) => use(new CheckoutCompletePage(page)),

  evidencia: async ({ page }, use, testInfo) => {
    // "Escenario exitoso | Compra..." -> escenario-exitoso
    const escenario = testInfo.title.split('|')[0].trim().toLowerCase().replace(/\s+/g, '-');
    const carpeta = path.join('reportes', 'capturas', escenario);
    fs.rmSync(carpeta, { recursive: true, force: true });

    let numero = 0;
    await use(async (nombre) => {
      numero += 1;
      const archivo = `${String(numero).padStart(2, '0')}-${nombre}.png`;
      const ruta = path.join(carpeta, archivo);
      await page.screenshot({ path: ruta, fullPage: true });
      await testInfo.attach(archivo, { path: ruta, contentType: 'image/png' });
    });
  },
});
