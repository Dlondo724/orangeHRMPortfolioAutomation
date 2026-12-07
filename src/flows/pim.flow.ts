import { PimPage } from '../pages';

export class EmployeeFlow {
  constructor(private pimPage: PimPage) {}

  async addEmployee(first: string, last: string) {
    await this.pimPage.navigateTo("PIM");
    await this.pimPage.openAddEmployee();
    await this.pimPage.addEmployee(first, last);
  }
}
