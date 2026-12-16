export { cn } from "cn";

export function covertToPalinObject<T>(value: T): T {
  return JSON.parse(JSON.stringify(value));
}
