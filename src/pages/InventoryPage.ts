import { Locator, Page } from '@playwright/test';
import { BasePage } from '../core/BasePage';
import type { Product } from '../data/compra.data';

/** Catalogo de productos. */
export class InventoryPage extends BasePage {
  protected readonly pageIdentifier: Locator;

  private readonly items: Locator;

  constructor(page: Page) {
    super(page);
    this.pageIdentifier = page.getByTestId('inventory-container');
    this.items = page.getByTestId('inventory-item');
  }

  /** Agrega el producto y devuelve el nombre y precio publicados en el catalogo. */
  async addToCart(productName: string): Promise<Product> {
    const item = this.items.filter({
      has: this.page.getByTestId('inventory-item-name').getByText(productName, { exact: true }),
    });
    const price = await item.getByTestId('inventory-item-price').innerText();
    await item.getByRole('button', { name: 'Add to cart' }).click();
    return { name: productName, price };
  }
}
