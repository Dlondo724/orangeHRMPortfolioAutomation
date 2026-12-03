import { expect } from "@playwright/test";
import { PimPage } from "../pages";

export class EmployeeAssertions {
  constructor(private pimPage: PimPage) {}

  async expectEmployeeSaved(): Promise<void> {
    await expect(this.pimPage.personalDetailsHeading).toBeVisible();
  }
}
