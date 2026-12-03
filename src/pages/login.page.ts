import { Page } from "@playwright/test";
import { BasePage } from "./base.page";

export class LoginPage extends BasePage {
  readonly username;
  readonly password;
  readonly loginBtn;
  readonly requiredMessages;
  readonly usernameRequired;
  readonly passwordRequired;
  readonly invalidCredentials;

  constructor(protected page: Page) {
    super(page);
    this.username = page.getByPlaceholder("Username");
    this.password = page.getByPlaceholder("Password");
    this.loginBtn = page.getByRole("button", { name: "Login" });
    this.requiredMessages = page
      .locator("span")
      .filter({ hasText: "Required" });
    this.usernameRequired = page
      .locator(".oxd-input-group")
      .filter({
        has: this.page.getByText("Username"),
      })
      .locator(".oxd-input-group__message");
    this.passwordRequired = this.page
      .locator(".oxd-input-group")
      .filter({
        has: this.page.getByText("Password"),
      })
      .locator(".oxd-input-group__message");
    this.invalidCredentials = page.getByText("Invalid credentials", {
      exact: true,
    });
  }

  async goto() {
    await this.page.goto("/web/index.php/auth/login");
  }

  async login(username: string, password: string): Promise<void> {
    await this.username.fill(username);
    await this.password.fill(password);
    await this.loginBtn.click();
  }
}
