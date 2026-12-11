import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from '../core/BasePage';
import type { Product } from '../data/compra.data';

/** Resumen de la compra antes de finalizarla. */
export class CheckoutOverviewPage extends BasePage {
  protected readonly pageIdentifier: Locator;

  private readonly subtotal: Locator;
  private readonly finishButton: Locator;

  constructor(page: Page) {
    super(page);
    this.subtotal = page.getByTestId('subtotal-label');
    this.finishButton = page.getByTestId('finish');
    this.pageIdentifier = this.finishButton;
  }

  /** El subtotal es la suma de los productos comprados. */
  async expectSubtotalOf(products: Product[]): Promise<void> {
    const sum = products.reduce((total, p) => total + Number(p.price.replace('$', '')), 0);
    await expect(this.subtotal, 'El subtotal no es la suma de los productos').toHaveText(
      `Item total: $${sum.toFixed(2)}`,
    );
  }

  async finish(): Promise<void> {
    await this.finishButton.click();
  }
}
