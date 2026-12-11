import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from '../core/BasePage';

/** Confirmacion de la compra. */
export class CheckoutCompletePage extends BasePage {
  protected readonly pageIdentifier: Locator;

  constructor(page: Page) {
    super(page);
    this.pageIdentifier = page.getByTestId('complete-header');
  }

  /** Sin distinguir mayusculas: el enunciado y el sitio las escriben distinto. */
  async expectConfirmation(message: string): Promise<void> {
    await expect(this.pageIdentifier, 'No se confirmo la compra').toContainText(message, {
      ignoreCase: true,
    });
  }
}
