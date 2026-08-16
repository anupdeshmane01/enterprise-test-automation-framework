import { Page } from '@playwright/test';
import { BasePage } from '../framework/core/basePage';
import { SmartLocator } from '../framework/core/SmartLocator';
import { environment } from '../config/environment';

export class LoginPage extends BasePage {
    private readonly smartLocator: SmartLocator;

    constructor(page: Page) {
        super(page);
        this.smartLocator = new SmartLocator(page);
    }

    async navigate(): Promise<void> {
        // await this.navigateTo(environment.baseUrl);
        await this.page.goto('/')
    }

    async login(username: string, password: string): Promise<void> {
        const usernameInput =
            await this.smartLocator.resolveInput(
                'Username',
                'username'
            );

        const passwordInput =
            await this.smartLocator.resolveInput(
                'Password',
                'password'
            );

        const loginButton =
            this.smartLocator.getByTestId('login-button');

        await this.fill(usernameInput, username);
        await this.fill(passwordInput, password);
        await this.click(loginButton);
    }
    async verifyLoginSuccessful(): Promise<void> {
        await this.page.waitForURL(/inventory/);
    }
}