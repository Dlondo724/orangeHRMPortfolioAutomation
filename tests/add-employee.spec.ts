import { test } from '../src/fixtures/base.fixture';

test('Admin can add an employee', async ({ flows, employeeAssertions, users }) => {
  await flows.auth.login(users.admin.username, users.admin.password);
  await flows.employee.addEmployee('John', 'Doe');
  await employeeAssertions.expectEmployeeSaved();
});
