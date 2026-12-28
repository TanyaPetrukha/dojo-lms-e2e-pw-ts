import { test as base } from "@playwright/test";
import { PageManager } from "@pages/PageManager";
import { defaultUsers } from "@dataGenerator/defaultUsers";
import { SessionHelper } from "./SessionHelper";

type Fixtures = {
  pages: PageManager;
  adminPages: PageManager;
};

export const test = base.extend<Fixtures>({
  pages: async ({ page }, use) => {
    const pages = new PageManager(page);
    await use(pages);
  },

  adminPages: async ({ browser, baseURL }, use) => {
    const adminAuthFile = await SessionHelper.getAuthFile(defaultUsers.admin);
    const adminContext = await browser.newContext({
      baseURL,
      storageState: adminAuthFile,
    });

    const adminPage = await adminContext.newPage();
    const adminPages = new PageManager(adminPage);

    await use(adminPages);

    await adminContext.close();
  },
});
