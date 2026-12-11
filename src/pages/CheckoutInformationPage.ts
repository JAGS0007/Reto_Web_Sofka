import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from '../core/BasePage';
import type { Buyer } from '../data/compra.data';

/** Formulario de compra. */
export class CheckoutInformationPage extends BasePage {
  protected readonly pageIdentifier: Locator;

  private readonly firstNameInput: Locator;
  private readonly lastNameInput: Locator;
  private readonly postalCodeInput: Locator;
  private readonly continueButton: Locator;
  private readonly errorMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.firstNameInput = page.getByTestId('firstName');
    this.lastNameInput = page.getByTestId('lastName');
    this.postalCodeInput = page.getByTestId('postalCode');
    this.continueButton = page.getByTestId('continue');
    this.errorMessage = page.getByTestId('error');
    this.pageIdentifier = this.firstNameInput;
  }

  async fillForm({ firstName, lastName, postalCode }: Buyer): Promise<void> {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.postalCodeInput.fill(postalCode);
  }

  async submit(): Promise<void> {
    await this.continueButton.click();
  }

  /** El formulario rechaza los datos y no avanza al resumen. */
  async expectRejected(message: string): Promise<void> {
    await expect(this.errorMessage, 'No se mostro el error esperado').toHaveText(message);
    await expect(this.page, 'La compra avanzo con datos incompletos').toHaveURL(/checkout-step-one/);
  }
}
