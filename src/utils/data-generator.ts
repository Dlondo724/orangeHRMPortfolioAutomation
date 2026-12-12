import { EmployeeName } from "../types/employee-name";

/**
 * Creates an AlphaNumeric employee id which is less then 10 characters which is the limit of the input
 * @returns
 */
export const generateEmployeeId = (): string => {
  return Date.now().toString(36).toUpperCase();
};

/**
 * Generatres a unique string using the epoch time generateded from the date now and a prefix
 * @param prefix
 * @returns
 */
export const generateUniqueString = (prefix: string): string => {
  return `${prefix}-${Date.now()}`;
};

/**
 * Converts Base36 timestamp to letters and returns them
 * @param length
 * @returns
 */
function generateAlphaSuffix(length = 8): string {
  const raw = `${Date.now().toString(36)}${Math.random().toString(36).substring(2, 8)}`;

  const lettersOnly = raw.replace(/[0-9]/g, (digit) =>
    String.fromCharCode(97 + Number(digit)),
  );

  const suffix = lettersOnly.slice(-length);

  return suffix.charAt(0).toUpperCase() + suffix.slice(1);
}

/**
 * Generates a EmployeeName type name
 * @returns a generated first and lastname according to the EmployeeName type
 */
export function generateUniqueName(): EmployeeName {
  return {
    firstName: `Test${generateAlphaSuffix()}`,
    lastName: `User${generateAlphaSuffix()}`,
  };
}
