import { mergeTests } from "@playwright/test";
import { test as authTest } from "./auth";
import { test as pagesTest } from "./pages";
import { test as apiClientTest } from "./apiClient";
import { test as consoleTest } from "./console";

export const test = mergeTests(authTest, pagesTest, apiClientTest, consoleTest);
export { expect } from "@playwright/test";
