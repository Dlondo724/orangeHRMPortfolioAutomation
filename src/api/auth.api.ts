import type { APIRequestContext, APIResponse } from "@playwright/test";
import { Credentials } from "../types";

export class ApiAuthentication {
  constructor(private readonly request: APIRequestContext) {}
  /**
   * Logs in a user using API with the Credentials type
   * @param user
   */
  async login(user: Credentials): Promise<void> {
    const response = await this.request.get("/web/index.php/auth/login");

    if (!response.ok()) {
      throw new Error(`Failed to retrieve login page: ${response.status()}`);
    }

    const html = await response.text();
    const tokenMatch = html.match(/:token="([^"]+)"/);

    if (!tokenMatch) {
      throw new Error("CSRF token not found in login page");
    }

    const csrfToken = tokenMatch[1]
      .replace(/&quot;/g, '"')
      .replace(/&amp;/g, "&");
    const loginResponse: APIResponse = await this.request.post(
      "/web/index.php/auth/validate",
      {
        form: {
          _token: csrfToken,
          username: user.username,
          password: user.password,
        },
        maxRedirects: 0,
      },
    );
    const redirectLocation = loginResponse.headers()["location"];

    if (
      loginResponse.status() !== 302 ||
      !redirectLocation?.includes("/dashboard/index")
    ) {
      throw new Error(
        `API login failed. Status: ${loginResponse.status()}, Redirect: ${redirectLocation}`,
      );
    }
  }
}
