import { test, expect } from "../../src/fixtures/base.fixture";
import { generateEmployeeId, generateUniqueName } from "../../src/utils";

test.describe("Api Testing", () => {
  test.describe.configure({ mode: "parallel" });
  test("TC-API-001 Retrieve employees", async ({
    apiAuthentication,
    users,
    employeeApi,
  }) => {
    await apiAuthentication.login(users.admin);
    const response = await employeeApi.getEmployees();

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(Array.isArray(body.data)).toBe(true);
    expect(body).toHaveProperty("meta");
  });

  test("TC-API-002 retrieve employee by Employee Number", async ({
    apiAuthentication,
    users,
    employeeApi,
  }) => {
    await apiAuthentication.login(users.admin);
    const employeeName = generateUniqueName();
    const employeeId = generateEmployeeId();
    const response = await employeeApi.createEmployee(employeeName, employeeId);
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.data.lastName).toBe(employeeName.lastName);
    expect(body.data.firstName).toBe(employeeName.firstName);
    expect(body.data.employeeId).toBe(employeeId);
    const employeeNumber: number = body.data.empNumber;
    expect(employeeNumber).toEqual(expect.any(Number));
    expect(employeeNumber).toBeGreaterThan(0);
    const empNumberResponse =
      await employeeApi.getEmployeeByNumber(employeeNumber);
    expect(empNumberResponse.status()).toBe(200);
    const empNumberBody = await empNumberResponse.json();
    expect(empNumberBody.data).toMatchObject(body.data);
  });

  test("TC-API-003 retrieve employee by Employee Id", async ({
    apiAuthentication,
    users,
    employeeApi,
  }) => {
    await apiAuthentication.login(users.admin);
    const employeeName = generateUniqueName();
    const employeeId = generateEmployeeId();
    const response = await employeeApi.createEmployee(employeeName, employeeId);
    expect(response.status()).toBe(200);
    const getEmpResponse = await employeeApi.getEmployeeByNameOrId({
      employeeId,
    });
    expect(getEmpResponse.status()).toBe(200);
    const getEmpBody = await getEmpResponse.json();
    expect(getEmpBody.meta.total).toBe(1);
    expect(getEmpBody.data).toHaveLength(1);
    expect(getEmpBody.data[0].employeeId).toBe(employeeId);
    expect(getEmpBody.data[0].firstName).toBe(employeeName.firstName);
    expect(getEmpBody.data[0].lastName).toBe(employeeName.lastName);
  });

  test("TC-API-004 Retrieve none existing Employee", async ({
    apiAuthentication,
    users,
    employeeApi,
  }) => {
    await apiAuthentication.login(users.admin);
    const employeeId = generateEmployeeId();
    const response = await employeeApi.getEmployeeByNameOrId({
      employeeId,
    });
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.meta.total).toBe(0);
    expect(body.data).toEqual([]);
  });

  test("TC-API-005 Required Field Validation", async ({
    apiAuthentication,
    users,
    employeeApi,
  }) => {
    await apiAuthentication.login(users.admin);
    const employeeName = generateUniqueName();
    const employeeId = generateEmployeeId();
    const response = await employeeApi.createEmployeeWithPartialData(
      { firstName: employeeName.firstName },
      employeeId,
    );
    const body = await response.json();
    expect(response.status()).toBe(422);
    expect(body.error.message).toBe("Invalid Parameter");
    expect(body.error.data.invalidParamKeys[0]).toContain("lastName");
  });
});
