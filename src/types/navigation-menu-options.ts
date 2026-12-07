export const NAVIGATION_MENU_OPTIONS = [
  "Admin",
  "PIM",
  "Leave",
  "Time",
  "Recruitment",
  "My Info",
  "Performance",
  "Dashboard",
  "Maintenance",
  "Claim",
  "Buzz",
] as const;

export type NavigationMenuOption = (typeof NAVIGATION_MENU_OPTIONS)[number];
