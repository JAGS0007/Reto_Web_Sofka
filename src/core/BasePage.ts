import { expect, Locator, Page } from '@playwright/test';
import { HeaderComponent } from '../components/HeaderComponent';

/**
 * Clase base del patron Page Object Model.
 * Las paginas no exponen `Page` ni `Locator` hacia las pruebas.
 */
export abstract class BasePage {
  /** Cabecera con el carrito, visible en toda la tienda tras autenticarse. */
  readonly header: HeaderComponent;

  protected constructor(protected readonly page: Page) {
    this.header = new HeaderComponent(page);
  }

  /** Elemento que confirma que la pagina termino de cargar. */
  protected abstract readonly pageIdentifier: Locator;

  async waitUntilLoaded(): Promise<void> {
    await expect(
      this.pageIdentifier,
      `No se desplego la pagina "${this.constructor.name}"`,
    ).toBeVisible();
  }
}
