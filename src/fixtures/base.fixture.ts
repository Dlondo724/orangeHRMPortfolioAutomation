import { test as base } from "@playwright/test";
import { LoginPage, DashboardPage, PimPage } from "../pages";
import { AuthFlow, EmployeeFlow } from "../flows";
import {
  DashboardAssertions,
  PimAssertions,
  LoginAssertions,
} from "../assertions";
import { users } from "../data/users";
import { EmployeeApi, ApiAuthentication } from "../api";

type Fixtures = {
  loginPage: LoginPage;
  dashboardPage: DashboardPage;
  pimPage: PimPage;
  flows: {
    auth: AuthFlow;
    employee: EmployeeFlow;
  };
  dashboardAssertions: DashboardAssertions;
  loginAssertions: LoginAssertions;
  pimAssertions: PimAssertions;
  users: typeof users;
  employeeApi: EmployeeApi;
  apiAuthentication: ApiAuthentication;
};

export const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  dashboardPage: async ({ page }, use) => {
    await use(new DashboardPage(page));
  },

  pimPage: async ({ page }, use) => {
    await use(new PimPage(page));
  },

  flows: async ({ loginPage, pimPage }, use) => {
    await use({
      auth: new AuthFlow(loginPage),
      employee: new EmployeeFlow(pimPage),
    });
  },

  dashboardAssertions: async ({ dashboardPage }, use) => {
    await use(new DashboardAssertions(dashboardPage));
  },

  pimAssertions: async ({ pimPage }, use) => {
    await use(new PimAssertions(pimPage));
  },
  loginAssertions: async ({ loginPage }, use) => {
    await use(new LoginAssertions(loginPage));
  },

  users: async ({}, use) => {
    await use(users);
  },
  employeeApi: async ({ page }, use) => {
    await use(new EmployeeApi(page.request));
  },
  apiAuthentication: async ({ page }, use) => {
    await use(new ApiAuthentication(page.request));
  },
});

export const expect = base.expect;
