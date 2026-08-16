import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { UserFactory } from '../test-data/UserFactory';

test.describe('Login', () => {
  test('should login successfully with valid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const user = UserFactory.standardUser();

    await loginPage.navigate();

    await loginPage.login(
      user.username,
      user.password
    );

    await loginPage.verifyLoginSuccessful();
  });
});