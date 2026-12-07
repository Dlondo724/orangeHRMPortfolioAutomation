import { expect } from "@playwright/test";
import { PimPage } from "../pages";
export class PimAssertions {
  constructor(private pimPage: PimPage) {}

  async expectPimPageHeader(): Promise<void> {
    await expect(this.pimPage.pimHeading).toBeVisible();
  }
}
