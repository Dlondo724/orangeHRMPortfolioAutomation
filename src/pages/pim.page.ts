import { Page, Locator } from "@playwright/test";
import { BasePage } from "./base.page";
import { EmployeeName, EmployeeSearchCriteria } from "../types";

export class PimPage extends BasePage {
  readonly addEmployeeLink;
  readonly firstName;
  readonly lastName;
  readonly employeeId;
  readonly addEmployeesSaveBtn;
  readonly pimHeading;
  readonly empListFirstName;
  readonly empListLastName;
  readonly empListEmployeeId;
  readonly empListSearchEmpId;
  readonly empListSearchButton;
  readonly empListSearchEmpName;
  readonly empListEmployeeTableRow;
  readonly personalDetailsSaveBtn;
  readonly noRecordsFound;
  readonly empListEmployeeCheckbox;
  readonly empListDeleteSelectedBtn;
  readonly deleteDialog;
  readonly confirmDeleteBtn;
  readonly cancelDeleteBtn;
  readonly lastnameRequired;
  readonly requiredMessages;

  constructor(protected page: Page) {
    super(page);
    this.addEmployeeLink = page.getByRole("link", { name: "Add Employee" });

    this.firstName = page.getByPlaceholder("First Name");
    this.lastName = page.getByPlaceholder("Last Name");
    this.employeeId = page
      .locator(".oxd-input-group")
      .filter({ hasText: "Employee Id" })
      .locator("input");

    this.addEmployeesSaveBtn = page.getByRole("button", { name: "Save" });

    this.pimHeading = page.getByRole("heading", { name: "PIM" });
    this.empListFirstName = page.getByRole("textbox", { name: "First Name" });
    this.empListLastName = page.getByRole("textbox", { name: "Last Name" });
    this.empListEmployeeId = page
      .locator(".oxd-input-group")
      .filter({ hasText: "Employee Id" })
      .locator("input");
    this.empListSearchEmpId = page
      .locator(".oxd-input-group")
      .filter({ hasText: "Employee Id" })
      .locator("input");
    this.empListSearchButton = page.getByRole("button", { name: "Search" });
    this.empListSearchEmpName = page
      .locator(".oxd-input-group")
      .filter({ hasText: "Employee Name" })
      .locator("input");
    this.empListEmployeeTableRow = page
      .locator(".oxd-table-card")
      .locator(".oxd-table-row");

    this.personalDetailsSaveBtn = page
      .locator("form")
      .filter({ has: page.getByPlaceholder("Last Name") })
      .getByRole("button", { name: "Save", exact: true });

    this.noRecordsFound = page
      .locator(".oxd-text--span")
      .filter({ hasText: "No Records Found" });

    this.empListEmployeeCheckbox = this.empListEmployeeTableRow.locator(
      ".oxd-checkbox-wrapper label",
    );

    this.empListDeleteSelectedBtn = page.getByRole("button", {
      name: "Delete Selected",
    });

    this.deleteDialog = page.getByRole("dialog");

    this.confirmDeleteBtn = this.deleteDialog.getByRole("button", {
      name: "Yes, Delete",
    });

    this.cancelDeleteBtn = this.deleteDialog.getByRole("button", {
      name: "No, Cancel",
    });

    this.requiredMessages = page
      .locator("span")
      .filter({ hasText: "Required" });
    this.lastnameRequired = page
      .locator(".oxd-input-group")
      .filter({ has: this.page.getByRole("textbox", { name: "Last Name" }) })
      .getByText("Required");
  }

  /**
   * clicks on the link to add an employee
   */
  async clickLinkAddEmployee() {
    await this.addEmployeeLink.click();
  }

  /**
   *adds the employee
   * @param employeeName
   * @param empId
   */
  async addEmployee(employeeName: EmployeeName, empId: string) {
    await this.firstName.fill(employeeName.firstName);
    await this.lastName.fill(employeeName.lastName);
    await this.employeeId.fill(empId);
    await this.addEmployeesSaveBtn.click();
    await this.page.waitForURL(/\/pim\/viewPersonalDetails\/empNumber\/\d+/, {
      waitUntil: "commit",
      timeout: 15000,
    });
    await this.getEmployeeHeading(employeeName).waitFor({
      state: "visible",
      timeout: 15000,
    });
  }

  /**
   * returns the employee heading First Name Last Name
   * @param employeeName
   * @returns the employee heading
   */
  getEmployeeHeading(employeeName: EmployeeName): Locator {
    return this.page.getByRole("heading", {
      name: `${employeeName.firstName} ${employeeName.lastName}`,
      exact: true,
    });
  }

  /**
   * searches for the employee
   * @param criteria
   */
  async searchEmployee(criteria: EmployeeSearchCriteria): Promise<void> {
    if (criteria.employeeId !== undefined) {
      await this.empListEmployeeId.fill(criteria.employeeId);
    }

    if (criteria.employeeName !== undefined) {
      await this.empListSearchEmpName.fill(criteria.employeeName);
      await this.empListSearchEmpName.press("ArrowDown");
      await this.empListSearchEmpName.press("Enter");
    }

    await this.empListSearchButton.click();
  }

  /**
   * gets the data from the indexed cell from the employee list tab
   * @param index
   * @returns
   */
  getEmployeeResultCell(index: number): Locator {
    return this.empListEmployeeTableRow.getByRole("cell").nth(index);
  }

  /**
   * Gets the employee id from the cell
   * @returns
   */
  getEmployeeIdCell(): Locator {
    return this.getEmployeeResultCell(1);
  }

  /**
   *
   * @returns gets the employee first name
   */
  getEmployeeFirstNameCell(): Locator {
    return this.getEmployeeResultCell(2);
  }

  /**
   * gets the employee last name
   * @returns
   */
  getEmployeeLastNameCell(): Locator {
    return this.getEmployeeResultCell(3);
  }

  /**
   * Goes to the Employee list/search page
   */
  async navigateToEmployeeList(): Promise<void> {
    const startTime = Date.now();

    // Start listening before navigation.
    const responsePromise = this.page.waitForResponse(
      (response) => {
        const url = new URL(response.url());

        return (
          url.pathname.endsWith("/api/v2/pim/employees") &&
          !url.searchParams.has("employeeId") &&
          response.status() === 200
        );
      },
      { timeout: 15000 },
    );

    await this.navigateTo("PIM");

    const response = await responsePromise;

    // Wait until the response body has finished.
    await response.finished();

    await this.empListEmployeeId.waitFor({
      state: "visible",
      timeout: 15000,
    });
  }

  /**
   * enters data in the Employee last name on the personal details section
   * @param lastName
   */
  async updateEmployeeLastName(lastName: string): Promise<void> {
    await this.empListLastName.fill(lastName);
    await this.personalDetailsSaveBtn.click();
  }

  /**
   * deletes an employee
   */
  async deleteEmployee(): Promise<void> {
    await this.empListEmployeeCheckbox.click();
    await this.empListDeleteSelectedBtn.click();
    await this.confirmDeleteBtn.click();
  }

  /**
   * fills the data on the new employee form the first or last name can be undefined in the method
   * @param employeeName
   * @param empId
   */
  async fillEmployeeForm(
    employeeName: Partial<EmployeeName>,
    empId: string,
  ): Promise<void> {
    if (employeeName.firstName !== undefined) {
      await this.firstName.fill(employeeName.firstName);
    }

    if (employeeName.lastName !== undefined) {
      await this.lastName.fill(employeeName.lastName);
    }

    await this.employeeId.fill(empId);
  }

  /**
   * clicks on the save button on the add employee section
   */
  async submitEmployeeForm(): Promise<void> {
    await this.addEmployeesSaveBtn.click();
  }
}
