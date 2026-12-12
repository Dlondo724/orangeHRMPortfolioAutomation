import { Page, Locator } from "@playwright/test";
import { UserMenuOption, NavigationMenuOption } from "../types";

export class BasePage {
  readonly userMenu;

  constructor(protected page: Page) {
    this.userMenu = page
      .locator(".oxd-userdropdown-tab")
      .getByRole("img", { name: "profile picture" });
  }

  /**
   * Logs out of the application
   */
  async logout(): Promise<void> {
    await this.userMenu.click();
    await this.getUserMenuOption("Logout").click();
  }

  /**
   * returns the locator for the selection of an option in the logout menu
   * UserMenuOption is a type found in the user-menu-options.ts
   * @param option
   * @returns the locator for the option
   */
  getUserMenuOption(option: UserMenuOption): Locator {
    return this.page.getByRole("menuitem", {
      name: option,
    });
  }
  /**
   * clicks on the user menu and then selects the option
   * @param option
   */
  async selectUserMenuOption(option: UserMenuOption): Promise<void> {
    await this.userMenu.click();
    await this.getUserMenuOption(option).click();
  }

  /**
   * clicks on the user menu to open it
   */
  async openUserMenu(): Promise<void> {
    await this.userMenu.click();
  }

  /**
   * returns the locator for the side navigation options
   * @param option
   * @returns locator
   */
  getNavigationMenuOption(option: NavigationMenuOption): Locator {
    return this.page.getByRole("link", {
      name: option,
    });
  }

  /**
   * clicks the side navigation option item sent from the type located in the navigation-menu-options.ts
   * @param option
   */
  async navigateTo(option: NavigationMenuOption): Promise<void> {
    await this.getNavigationMenuOption(option).click();
  }
}
