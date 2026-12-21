import type { UserData } from "@interfaces/UserInterface.interface";
import { createUniqueId } from "./UniqueIdFactory.factory";

export function createUser(): UserData {
  const uniqueId = createUniqueId();

  return {
    name: `Test User ${uniqueId}`,
    email: `user.${uniqueId}@dojo.test`,
    password: "ValidPass-2026!",
  };
}
