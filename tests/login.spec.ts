import { test } from "../src/fixtures/base.fixture";

test.describe("Login", () => {
  test(
    "TC-LOGIN-001 Valid log in",
    { tag: ["@smoke", "@login", "@positive"] },
    async ({ flows, dashboardAssertions, users }) => {
      await flows.auth.login(users.admin);
      await dashboardAssertions.expectLoggedIn();
    },
  );

  test(
    "TC-LOGIN-002 Username Required",
    { tag: ["@login", "@negative"] },
    async ({ loginPage, users, loginAssertions }) => {
      await loginPage.goto();
      await loginPage.login("", users.admin.password);
      await loginAssertions.expectUsernameRequired();
    },
  );

  test(
    "TC-LOGIN-003 Password Required",
    { tag: ["@login", "@negative"] },
    async ({ loginPage, users, loginAssertions }) => {
      await loginPage.goto();
      await loginPage.login(users.admin.username, "");
      await loginAssertions.expectPasswordRequired();
    },
  );

  test(
    "TC-LOGIN-004 Both Username and Password Required",
    { tag: ["@login", "@negative"] },
    async ({ loginPage, loginAssertions }) => {
      await loginPage.goto();
      await loginPage.login("", "");
      await loginAssertions.expectRequiredMessageCount(2);
    },
  );

  test(
    "TC-LOGIN-005 Invalid Credentials",
    { tag: ["@login", "@negative"] },
    async ({ loginPage, users, loginAssertions }) => {
      await loginPage.goto();
      await loginPage.login(
        users.invalidUser.username,
        users.invalidUser.password,
      );
      await loginAssertions.expectInvalidCredentialsMessage();
    },
  );
});
