import { LoginPage } from "../pages";
import { Credentials } from "../types";

export class AuthFlow {
  constructor(private loginPage: LoginPage) {}

  /**
   * async workflow function to goto the URL and login to the application
   * @param user
   */
  async login(user: Credentials): Promise<void> {
    await this.loginPage.goto();
    await this.loginPage.login(user.username, user.password);
    await this.loginPage.waitForDashboard();
  }
}
