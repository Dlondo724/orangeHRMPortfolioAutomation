import { expect } from '@playwright/test';
import { DashboardPage } from '../pages';

export class DashboardAssertions {
  constructor(private dashboardPage: DashboardPage) {}

  async expectLoggedIn() {
    await expect(this.dashboardPage.dashboardHeading).toBeVisible();
  }
}
