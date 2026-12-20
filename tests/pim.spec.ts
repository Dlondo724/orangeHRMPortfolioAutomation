import { test } from "../src/fixtures/base.fixture";
import { generateEmployeeId, generateUniqueName } from "../src/utils";
import type { EmployeeName } from "../src/types";

test.describe("PIM", () => {
  test(
    "TC-PIM-001 Navigate to Personal Information Management",
    { tag: ["@pim"] },
    async ({ flows, users, pimPage, pimAssertions }) => {
      await flows.auth.login(users.admin);
      await pimPage.navigateTo("PIM");
      await pimAssertions.expectPimPageHeader();
    },
  );

  test(
    "TC-PIM-002 Admin can add an employee",
    { tag: ["@pim", "@smoke", "@regression"] },
    async ({ flows, pimAssertions, users }) => {
      test.setTimeout(60000);

      const employeeId = generateEmployeeId();
      const employeeName = generateUniqueName();
      await flows.auth.login(users.admin);
      await flows.employee.addEmployee(employeeName, employeeId);
      await pimAssertions.expectEmployeeCreated(employeeName, employeeId);
    },
  );

  test(
    "TC-PIM-003 Admin search for an employee by employee id",
    { tag: ["@pim", "@smoke", "@regression"] },
    async ({ flows, pimPage, pimAssertions, users }) => {
      test.setTimeout(60000);

      const employeeId = generateEmployeeId();
      const employeeName = generateUniqueName();
      await flows.auth.login(users.admin);
      await flows.employee.addEmployee(employeeName, employeeId);
      await pimPage.navigateToEmployeeList();
      await pimPage.searchEmployee({ employeeId });
      await pimAssertions.expectSearchResults(1, employeeName, employeeId);
    },
  );

  test(
    "TC-PIM-004 Admin search for an employee by employee name",
    { tag: ["@pim", "@smoke"] },
    async ({ flows, pimPage, pimAssertions, users }) => {
      test.setTimeout(60000);

      const employeeId = generateEmployeeId();
      const employeeName = generateUniqueName();
      await flows.auth.login(users.admin);
      await flows.employee.addEmployee(employeeName, employeeId);
      await pimPage.navigateToEmployeeList();
      await pimPage.searchEmployee({
        employeeName: `${employeeName.firstName} ${employeeName.lastName}`,
      });
      await pimAssertions.expectSearchResults(1, employeeName, employeeId);
    },
  );

  test(
    "TC-PIM-005 Admin search for an employee by none existant employee id",
    { tag: ["@pim", "@negative"] },
    async ({ flows, pimPage, pimAssertions, users }) => {
      //test.setTimeout(60000);

      const employeeId = generateEmployeeId();
      await flows.auth.login(users.admin);
      await pimPage.navigateToEmployeeList();
      await pimPage.searchEmployee({ employeeId });
      await pimAssertions.expectNoSearchResults();
    },
  );

  test(
    "TC-PIM-006 Edit Employee",
    { tag: ["@pim", "@smoke", "@regression"] },
    async ({ flows, pimPage, pimAssertions, users }) => {
      const employeeId = generateEmployeeId();
      const employeeName = generateUniqueName();
      const updateLastName = generateUniqueName().lastName;
      const updatedEmployeeName: EmployeeName = {
        ...employeeName,
        lastName: updateLastName,
      };
      await flows.auth.login(users.admin);
      await flows.employee.addEmployee(employeeName, employeeId);
      // Verify the original employee data has loaded.
      await pimAssertions.expectEmpListLastName(employeeName.lastName);
      await pimPage.updateEmployeeLastName(updateLastName);
      await pimAssertions.expectEmpListLastName(updateLastName);
      await pimPage.navigateToEmployeeList();
      await pimPage.searchEmployee({ employeeId });
      await pimAssertions.expectSearchResults(
        1,
        updatedEmployeeName,
        employeeId,
      );
    },
  );
  test(
    "TC-PIM-007 Admin can delete an employee",
    { tag: ["@pim"] },
    async ({ flows, pimPage, pimAssertions, users }) => {
      test.setTimeout(60000);

      const employeeId = generateEmployeeId();
      const employeeName = generateUniqueName();
      await flows.auth.login(users.admin);
      await flows.employee.addEmployee(employeeName, employeeId);
      await pimPage.navigateToEmployeeList();
      await pimPage.searchEmployee({ employeeId });
      await pimAssertions.expectSearchResults(1, employeeName, employeeId);
      await pimPage.deleteEmployee();
      await pimAssertions.expectNoSearchResults();
      await pimPage.searchEmployee({ employeeId });
      await pimAssertions.expectNoSearchResults();
    },
  );
  test(
    "TC-PIM-008 Returns Error Message wehn missing required full name part",
    { tag: ["@pim", "@negative"] },
    async ({ flows, pimAssertions, users, pimPage }) => {
      test.setTimeout(60000);

      const employeeId = generateEmployeeId();
      const employeeName = generateUniqueName();
      await flows.auth.login(users.admin);
      await pimPage.navigateTo("PIM");
      await pimPage.clickLinkAddEmployee();
      await pimPage.fillEmployeeForm(
        { firstName: employeeName.firstName },
        employeeId,
      );
      await pimPage.submitEmployeeForm();
      await pimAssertions.expectLastNameRequired();
    },
  );
});
