import { expect } from "@playwright/test";
import { LoginPage } from "../pages";

export class LoginAssertions {
  constructor(private loginPage: LoginPage) {}
  /**
   * expect the message for the username to be required
   */
  async expectUsernameRequired(): Promise<void> {
    await expect(this.loginPage.usernameRequired).toBeVisible();
  }

  /**
   * expect the message for the password to be required
   */
  async expectPasswordRequired(): Promise<void> {
    await expect(this.loginPage.passwordRequired).toBeVisible();
  }

  /**
   * expect the count of the required messages, because the message is the same for both username and password
   * @param requiredCount
   */
  async expectRequiredMessageCount(requiredCount: number): Promise<void> {
    await expect(this.loginPage.requiredMessages).toHaveCount(requiredCount);
  }
  /**
   * expect the invalid credential message
   */
  async expectInvalidCredentialsMessage(): Promise<void> {
    await expect(this.loginPage.invalidCredentials).toBeVisible();
  }

  /**
   * expect the login page heading
   */
  async expectLoginPageVisible(): Promise<void> {
    await expect(this.loginPage.loginPageHeading).toBeVisible();
  }
}
