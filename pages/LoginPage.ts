import { Page } from '@playwright/test';
import { BasePage } from '../framework/core/basePage';
import { SmartLocator } from '../framework/core/SmartLocator';

export class LoginPage extends BasePage {
  private readonly smartLocator: SmartLocator;

  constructor(page: Page) {
    super(page);
    this.smartLocator = new SmartLocator(page);
  }

  async navigate(): Promise<void> {
    await this.navigateTo('https://www.saucedemo.com/');
  }

  async login(username: string, password: string): Promise<void> {
    const usernameInput = this.smartLocator.getByTestId('username');
    const passwordInput = this.smartLocator.getByTestId('password');
    const loginButton = this.smartLocator.getByRole('button', 'Login');

    await this.fill(usernameInput, username);
    await this.fill(passwordInput, password);
    await this.click(loginButton);
  }
}