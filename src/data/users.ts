import { Credentials } from "../types";

function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

export const users: Record<string, Credentials> = {
  admin: {
    username: requireEnv("ORANGEHRM_USER"),
    password: requireEnv("ORANGEHRM_PASS"),
  },
  invalidUser: {
    username: "invalidUserName",
    password: "InvalidPassword456",
  },
};
