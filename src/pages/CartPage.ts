import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from '../core/BasePage';
import type { Product } from '../data/compra.data';

/** Carrito de compras. */
export class CartPage extends BasePage {
  protected readonly pageIdentifier: Locator;

  private readonly names: Locator;
  private readonly prices: Locator;
  private readonly checkoutButton: Locator;

  constructor(page: Page) {
    super(page);
    this.pageIdentifier = page.getByTestId('cart-list');
    this.names = page.getByTestId('inventory-item-name');
    this.prices = page.getByTestId('inventory-item-price');
    this.checkoutButton = page.getByTestId('checkout');
  }

  /** El carrito contiene exactamente esos productos, con el precio del catalogo. */
  async expectProducts(products: Product[]): Promise<void> {
    await expect(this.names, 'Los productos del carrito no coinciden').toHaveText(
      products.map((p) => p.name),
    );
    await expect(this.prices, 'Los precios del carrito no coinciden').toHaveText(
      products.map((p) => p.price),
    );
  }

  async checkout(): Promise<void> {
    await this.checkoutButton.click();
  }
}
