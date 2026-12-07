export const USER_MENU_OPTIONS = [
  "About",
  "Support",
  "Change Password",
  "Logout",
] as const;

export type UserMenuOption = (typeof USER_MENU_OPTIONS)[number];
