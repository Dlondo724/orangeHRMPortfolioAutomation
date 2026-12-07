import { Page } from "@playwright/test";
import { BasePage } from "./base.page";

export class PimPage extends BasePage {
  readonly addEmployeeLink;
  readonly firstName;
  readonly lastName;
  readonly saveBtn;
  readonly pimHeading;

  constructor(protected page: Page) {
    super(page);
    this.addEmployeeLink = page.getByRole("link", { name: "Add Employee" });

    this.firstName = page.getByPlaceholder("First Name");
    this.lastName = page.getByPlaceholder("Last Name");

    this.saveBtn = page.getByRole("button", { name: "Save" });

    this.pimHeading = page.getByRole("heading", { name: "PIM" });
  }

  async openAddEmployee() {
    await this.addEmployeeLink.click();
  }

  async addEmployee(first: string, last: string) {
    await this.firstName.fill(first);
    await this.lastName.fill(last);
    await this.saveBtn.click();
  }
}
