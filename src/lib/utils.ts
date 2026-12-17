import clsx, { type ClassValue } from "clsx";

export * from "./text";

export function cn(...inputs: ClassValue[]): string {
  return clsx(inputs);
}
