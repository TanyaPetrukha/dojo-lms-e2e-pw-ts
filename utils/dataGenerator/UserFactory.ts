import type { UserData } from "@interfaces/UserInterface";
import { createUniqueId } from "./UniqueIdFactory";

export function createUserData(): UserData {
  const uniqueId = createUniqueId();

  return {
    name: `Test User ${uniqueId}`,
    email: `user.${uniqueId}@dojo.test`,
    password: "ValidPass-2026!",
  };
}
