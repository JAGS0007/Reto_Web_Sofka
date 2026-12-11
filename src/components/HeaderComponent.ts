import { expect, Locator, Page } from '@playwright/test';

/** Cabecera de la tienda: acceso al carrito y contador de productos. */
export class HeaderComponent {
  private readonly cartLink: Locator;
  private readonly cartBadge: Locator;

  constructor(page: Page) {
    this.cartLink = page.getByTestId('shopping-cart-link');
    this.cartBadge = page.getByTestId('shopping-cart-badge');
  }

  async goToCart(): Promise<void> {
    await this.cartLink.click();
  }

  async expectCartCount(expected: number): Promise<void> {
    await expect(this.cartBadge, 'El contador del carrito no coincide').toHaveText(String(expected));
  }
}
