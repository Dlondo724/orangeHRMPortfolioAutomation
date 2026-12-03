import { LoginPage } from "../pages";
import { Credentials } from "../data/users";

export class AuthFlow {
  constructor(private loginPage: LoginPage) {}

  async login(user: Credentials): Promise<void> {
    await this.loginPage.goto();
    await this.loginPage.login(user.username, user.password);
  }
}
