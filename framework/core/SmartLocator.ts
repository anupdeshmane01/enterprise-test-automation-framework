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

  async resolveInput(
    name: string,
    testId?: string
  ): Promise<Locator> {
    if (testId) {
      const testIdLocator = this.getByTestId(testId);

      if (await testIdLocator.count() > 0) {
        console.log(
          `[SmartLocator] ${name} → data-testid strategy resolved`
        );

        return testIdLocator;
      }
    }

    const labelLocator = this.getByLabel(name);

    if (await labelLocator.count() > 0) {
      console.log(
        `[SmartLocator] ${name} → label strategy resolved`
      );

      return labelLocator;
    }

    const roleLocator = this.page.getByRole('textbox', {
      name,
    });

    if (await roleLocator.count() > 0) {
      console.log(
        `[SmartLocator] ${name} → role strategy resolved`
      );

      return roleLocator;
    }

    const placeholderLocator =
      this.getByPlaceholder(name);

    if (await placeholderLocator.count() > 0) {
      console.log(
        `[SmartLocator] ${name} → placeholder strategy resolved`
      );

      return placeholderLocator;
    }

    throw new Error(
      `[SmartLocator] Unable to resolve element: ${name}`
    );
  }
}