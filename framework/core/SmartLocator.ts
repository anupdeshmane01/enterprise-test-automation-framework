import { Locator, Page } from '@playwright/test';

export class SmartLocator {
  constructor(private readonly page: Page) {}

  getByTestId(testId: string): Locator {
    return this.page.getByTestId(testId);
  }

  getByLabel(label: string): Locator {
    return this.page.getByLabel(label);
  }

  getByRole(
    role: Parameters<Page['getByRole']>[0],
    name: string
  ): Locator {
    return this.page.getByRole(role, { name });
  }

  getByPlaceholder(placeholder: string): Locator {
    return this.page.getByPlaceholder(placeholder);
  }

  getByText(text: string): Locator {
    return this.page.getByText(text);
  }

  getInput(name: string): Locator {
    return this.page
      .getByLabel(name)
      .or(this.page.getByRole('textbox', { name }))
      .or(this.page.getByPlaceholder(name));
  }
}