import { test as setup } from "@playwright/test";
import { getValidSession } from "@fixtures/sessionHelper";

setup("authenticate admin", async () => {
  await getValidSession("admin");
});

setup("authenticate student", async () => {
  await getValidSession("student");
});
