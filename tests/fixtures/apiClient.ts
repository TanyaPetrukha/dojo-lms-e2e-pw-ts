import { request, test as base } from "@playwright/test";
import { APIClient } from "@api/APIClient";
import { defaultUsers } from "@dataGenerator/defaultUsers";
import { SessionHelper } from "./SessionHelper";

type Fixtures = {
  apiClient: APIClient;
  adminApiClient: APIClient;
};

export const test = base.extend<Fixtures>({
  apiClient: async ({ request }, use) => {
    const apiClient = new APIClient(request);
    await use(apiClient);
  },

  adminApiClient: async ({ baseURL }, use) => {
    const adminAuthFile = await SessionHelper.getAuthFile(defaultUsers.admin);
    const apiContext = await request.newContext({
      baseURL,
      extraHTTPHeaders: { origin: baseURL! },
      storageState: adminAuthFile,
    });

    const adminApiClient = new APIClient(apiContext);

    await use(adminApiClient);

    await apiContext.dispose();
  },
});
