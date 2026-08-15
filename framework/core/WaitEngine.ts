import { Locator, Page } from '@playwright/test';

export class WaitEngine {
  constructor(private readonly page: Page) {}

  async waitForVisible(
    locator: Locator,
    timeout = 10_000
  ): Promise<void> {
    await locator.waitFor({
      state: 'visible',
      timeout,
    });
  }

  async waitForHidden(
    locator: Locator,
    timeout = 10_000
  ): Promise<void> {
    await locator.waitFor({
      state: 'hidden',
      timeout,
    });
  }

  async waitForEnabled(
    locator: Locator,
    timeout = 10_000
  ): Promise<void> {
    await locator.waitFor({
      state: 'visible',
      timeout,
    });

    await locator.isEnabled({ timeout });
  }

  async waitForUrl(
    url: string | RegExp,
    timeout = 10_000
  ): Promise<void> {
    await this.page.waitForURL(url, { timeout });
  }

  async waitForPageReady(timeout = 30_000): Promise<void> {
    await this.page.waitForLoadState('domcontentloaded', {
      timeout,
    });
  }

  async waitForLoaderToDisappear(
    loader: Locator,
    timeout = 30_000
  ): Promise<void> {
    await loader.waitFor({
      state: 'hidden',
      timeout,
    });
  }
}