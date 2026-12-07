import { Page, Locator } from "@playwright/test";
import { UserMenuOption, NavigationMenuOption } from "../types";

export class BasePage {
  readonly userMenu;

  constructor(protected page: Page) {
    this.userMenu = page.getByRole("img", { name: "profile picture" });
  }

  async logout(): Promise<void> {
    await this.userMenu.click();
    await this.getUserMenuOption("Logout").click();
  }

  getUserMenuOption(option: UserMenuOption): Locator {
    return this.page.getByRole("menuitem", {
      name: option,
    });
  }

  async selectUserMenuOption(option: UserMenuOption): Promise<void> {
    await this.userMenu.click();
    await this.getUserMenuOption(option).click();
  }

  async openUserMenu(): Promise<void> {
    await this.userMenu.click();
  }

  getNavigationMenuOption(option: NavigationMenuOption): Locator {
    return this.page.getByRole("link", {
      name: option,
    });
  }

  async navigateTo(option: NavigationMenuOption): Promise<void> {
    await this.getNavigationMenuOption(option).click();
  }
}
