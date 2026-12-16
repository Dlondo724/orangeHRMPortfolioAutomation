import { expect } from "@playwright/test";
import { PimPage } from "../pages";
import { EmployeeName } from "../types";
export class PimAssertions {
  constructor(private pimPage: PimPage) {}

  /**
   * expect the pim header to be available
   */
  async expectPimPageHeader(): Promise<void> {
    await expect(this.pimPage.pimHeading).toBeVisible();
  }

  /**
   * expect the new employee information to be displayed correctly
   * in the Employee List tab page after employee is created
   * @param employeeName
   * @param empId
   */
  async expectEmployeeCreated(
    employeeName: EmployeeName,
    empId: string,
  ): Promise<void> {
    await expect(this.pimPage.getEmployeeHeading(employeeName)).toBeVisible();
    await expect(this.pimPage.empListFirstName).toHaveValue(
      employeeName.firstName,
    );
    await expect(this.pimPage.empListLastName).toHaveValue(
      employeeName.lastName,
    );
    await expect(this.pimPage.empListEmployeeId).toHaveValue(empId);
  }

  /**
   * verifies the return of an employee search row
   * @param numberReturned
   * @param employeeName
   * @param employeeId
   */
  async expectSearchResults(
    numberReturned: number,
    employeeName: EmployeeName,
    employeeId: string,
  ) {
    await expect(this.pimPage.getEmployeeIdCell()).toHaveText(employeeId, {
      timeout: 15000,
    });
    await expect(this.pimPage.empListEmployeeTableRow).toHaveCount(
      numberReturned,
    );

    await expect(this.pimPage.getEmployeeFirstNameCell()).toHaveText(
      employeeName.firstName,
    );

    await expect(this.pimPage.getEmployeeLastNameCell()).toHaveText(
      employeeName.lastName,
    );
  }

  /**
   * Verify the value of the lastname text box on the PIM Personal Details
   * @param lastName
   */
  async expectEmpListLastName(lastName: string) {
    await expect(this.pimPage.empListLastName).toHaveValue(lastName);
  }

  /**
   * verify the 0 search results for a PIM employee search
   */
  async expectNoSearchResults(): Promise<void> {
    await expect(this.pimPage.noRecordsFound).toBeVisible();
    await expect(this.pimPage.empListEmployeeTableRow).toHaveCount(0);
  }

  /**
   * verify the last name required message when trying to add an employee with no last name
   */
  async expectLastNameRequired(): Promise<void> {
    await expect(this.pimPage.lastnameRequired).toBeVisible();
  }
}
