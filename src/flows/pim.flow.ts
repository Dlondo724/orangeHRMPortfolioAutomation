import { PimPage } from "../pages";
import { EmployeeName } from "../types";

export class EmployeeFlow {
  constructor(private pimPage: PimPage) {}

  async addEmployee(employee: EmployeeName, empId: string) {
    await this.pimPage.navigateTo("PIM");
    await this.pimPage.clickLinkAddEmployee();
    await this.pimPage.addEmployee(employee, empId);
  }
}
