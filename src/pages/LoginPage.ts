import { Locator, Page } from '@playwright/test';
import { BasePage } from '../core/BasePage';
import type { Credentials } from '../data/compra.data';

/** Pantalla de autenticacion. */
export class LoginPage extends BasePage {
  protected readonly pageIdentifier: Locator;

  private readonly usernameInput: Locator;
  private readonly passwordInput: Locator;
  private readonly loginButton: Locator;

  constructor(page: Page) {
    super(page);
    this.usernameInput = page.getByTestId('username');
    this.passwordInput = page.getByTestId('password');
    this.loginButton = page.getByTestId('login-button');
    this.pageIdentifier = this.loginButton;
  }

  async open(): Promise<void> {
    await this.page.goto('/');
    await this.waitUntilLoaded();
  }

  async login({ username, password }: Credentials): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}
