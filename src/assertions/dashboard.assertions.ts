import { expect } from "@playwright/test";
import { DashboardPage } from "../pages";
import { USER_MENU_OPTIONS, NAVIGATION_MENU_OPTIONS } from "../types";

export class DashboardAssertions {
  constructor(private dashboardPage: DashboardPage) {}

  async expectLoggedIn(): Promise<void> {
    await expect(this.dashboardPage.dashboardHeading).toBeVisible();
  }

  async expectUserMenuOptions(): Promise<void> {
    for (const option of USER_MENU_OPTIONS) {
      await expect(this.dashboardPage.getUserMenuOption(option)).toBeVisible();
    }
  }

  async expectNavigationMenuOptions(): Promise<void> {
    for (const option of NAVIGATION_MENU_OPTIONS) {
      await expect(
        this.dashboardPage.getNavigationMenuOption(option),
      ).toBeVisible();
    }
  }
}
