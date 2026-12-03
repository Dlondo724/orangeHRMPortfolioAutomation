function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}
export type Credentials = {
  username: string;
  password: string;
};
export const users = {
  admin: {
    username: requireEnv("ORANGEHRM_USER"),
    password: requireEnv("ORANGEHRM_PASS"),
  },
  invalidUser: {
    username: "invalidUserName",
    password: "InvalidPassword456",
  },
};
