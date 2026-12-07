import { test } from "../src/fixtures/base.fixture";

test.describe("Dashboard functionality", () => {
  test(
    "TC-DASHBOARD-001 User Menu Opens",
    { tag: ["@smoke", "@dashboard"] },
    async ({ flows, users, dashboardPage, dashboardAssertions }) => {
      await flows.auth.login(users.admin);
      await dashboardPage.openUserMenu();
      await dashboardAssertions.expectUserMenuOptions();
    },
  );

  test(
    "TC-DASHBOARD-002 Logout",
    { tag: ["@smoke", "@dashboard", "@regression"] },
    async ({ flows, dashboardPage, users, loginAssertions }) => {
      await flows.auth.login(users.admin);
      await dashboardPage.logout();
      await loginAssertions.expectLoginPageVisible();
    },
  );

  test(
    "TC-DASHBOARD-003 Navigation Menu Options",
    { tag: ["@smoke", "@dashboard"] },
    async ({ flows, users, dashboardAssertions }) => {
      await flows.auth.login(users.admin);
      await dashboardAssertions.expectNavigationMenuOptions();
    },
  );
});
