import { Page } from '@playwright/test';
import { BasePage } from './base.page';

export class DashboardPage extends BasePage{
  readonly dashboardHeading;

  constructor(protected page: Page)
 {
    super(page);
    this.dashboardHeading = page.getByRole('heading', { name: 'Dashboard' });
  }
}
