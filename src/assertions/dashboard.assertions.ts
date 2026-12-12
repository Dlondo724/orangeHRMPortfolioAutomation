import { expect } from "@playwright/test";
import { DashboardPage } from "../pages";
import { USER_MENU_OPTIONS, NAVIGATION_MENU_OPTIONS } from "../types";

export class DashboardAssertions {
  constructor(private dashboardPage: DashboardPage) {}

  /**
   * expect the dashboard heading to be visible after a successful login
   */
  async expectLoggedIn(): Promise<void> {
    await expect(this.dashboardPage.dashboardHeading).toBeVisible();
  }

  /**
   * expect the user menu options for be visible.
   * Uses a loop to go through an array of the USER_MENU_OPTIONS found in the user-menu-options.ts
   */
  async expectUserMenuOptions(): Promise<void> {
    for (const option of USER_MENU_OPTIONS) {
      await expect(this.dashboardPage.getUserMenuOption(option)).toBeVisible();
    }
  }

  /**
   * expect the naviagtion menu options for be visible.
   * Uses a loop to go through an array of the NAVIGATION_MENU_OPTIONS found in the
   * navigation-menu-options.ts
   */
  async expectNavigationMenuOptions(): Promise<void> {
    for (const option of NAVIGATION_MENU_OPTIONS) {
      await expect(
        this.dashboardPage.getNavigationMenuOption(option),
      ).toBeVisible();
    }
  }
}
