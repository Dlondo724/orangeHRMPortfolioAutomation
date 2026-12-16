import type { APIRequestContext, APIResponse } from "@playwright/test";
import type { EmployeeName, EmployeeSearchCriteria } from "../types";

export class EmployeeApi {
  constructor(private readonly request: APIRequestContext) {}

  /**
   * gets the employee gtom the api default is 10 employees
   * @returns
   */
  async getEmployees(): Promise<APIResponse> {
    return this.request.get(
      "https://opensource-demo.orangehrmlive.com/web/index.php/api/v2/pim/employees",
      {
        params: {
          limit: 10,
          offset: 0,
          model: "detailed",
        },
      },
    );
  }

  /**
   * creates an employee using api using the EmployeeName type and emplyeeId
   * @param employeeName
   * @param employeeId
   * @returns
   */
  async createEmployee(
    employeeName: EmployeeName,
    employeeId: string,
  ): Promise<APIResponse> {
    return this.request.post(
      "https://opensource-demo.orangehrmlive.com/web/index.php/api/v2/pim/employees",
      {
        data: {
          firstName: employeeName.firstName,
          lastName: employeeName.lastName,
          employeeId,
        },
      },
    );
  }

  /**
   * gets an Employee using the Employee number generated upon creating the employee
   * and is retrieved when searching the Employee
   * @param employeeNumber
   * @returns
   */
  async getEmployeeByNumber(employeeNumber: number): Promise<APIResponse> {
    return this.request.get(
      `https://opensource-demo.orangehrmlive.com/web/index.php/api/v2/pim/employees/${employeeNumber}`,
      {
        params: {
          model: "detailed",
        },
      },
    );
  }

  /**
   * Searches for an employee by Name or Id using the EmployeeSearchCriteria type
   * @param criteria
   * @returns
   */
  async getEmployeeByNameOrId(
    criteria: EmployeeSearchCriteria,
  ): Promise<APIResponse> {
    const searchCriteria = criteria.employeeId ?? criteria.employeeName;
    if (searchCriteria === undefined) {
      throw new Error("Employee ID or employee name is required");
    }
    return this.request.get(
      "https://opensource-demo.orangehrmlive.com/web/index.php/api/v2/pim/employees",
      {
        params: {
          limit: 10,
          offset: 0,
          model: "detailed",
          nameOrId: searchCriteria,
        },
      },
    );
  }

  /**
   * creates an employee usong the API where it is missing required data
   * @param employeeName
   * @param employeeId
   * @returns
   */
  async createEmployeeWithPartialData(
    employeeName: Partial<EmployeeName>,
    employeeId: string,
  ): Promise<APIResponse> {
    return this.request.post(
      "https://opensource-demo.orangehrmlive.com/web/index.php/api/v2/pim/employees",
      {
        data: {
          ...employeeName,
          employeeId,
        },
      },
    );
  }
}
