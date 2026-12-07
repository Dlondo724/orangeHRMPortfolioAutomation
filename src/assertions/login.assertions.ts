import { expect } from "@playwright/test";
import { LoginPage } from "../pages";

export class LoginAssertions {
  constructor(private loginPage: LoginPage) {}

  async expectUsernameRequired(): Promise<void> {
    await expect(this.loginPage.usernameRequired).toBeVisible();
  }

  async expectPasswordRequired(): Promise<void> {
    await expect(this.loginPage.passwordRequired).toBeVisible();
  }

  async expectRequiredMessageCount(requiredCount: number): Promise<void> {
    await expect(this.loginPage.requiredMessages).toHaveCount(requiredCount);
  }

  async expectInvalidCredentialsMessage(): Promise<void> {
    await expect(this.loginPage.invalidCredentials).toBeVisible();
  }

  async expectLoginPageVisible(): Promise<void> {
    await expect(this.loginPage.loginPageHeading).toBeVisible();
  }
}
