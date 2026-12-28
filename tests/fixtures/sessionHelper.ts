import fs from "fs";
import { expect, request } from "@playwright/test";
import { APIClient } from "@api/APIClient";
import type { UserCredentials } from "@interfaces/UserInterface";

export class SessionHelper {
  static async getAuthFile(user: UserCredentials) {
    const authFile = `.auth/${user.email}.json`;

    if (fs.existsSync(authFile)) {
      const isSessionValid = await this.isSessionValid(authFile);
      if (!isSessionValid) {
        fs.rmSync(authFile, { force: true });
      }
    }

    if (!fs.existsSync(authFile)) {
      await this.signInAndSave(user, authFile);
    }

    return authFile;
  }

  private static async isSessionValid(authFile: string) {
    const apiContext = await request.newContext({
      baseURL: process.env.APP_URL,
      storageState: authFile,
    });

    const response = await apiContext.get("/dashboard", { maxRedirects: 0 });
    const isSessionValid = response.ok();

    await apiContext.dispose();

    return isSessionValid;
  }

  private static async signInAndSave(user: UserCredentials, authFile: string) {
    const apiContext = await request.newContext({
      baseURL: process.env.APP_URL,
      extraHTTPHeaders: { origin: process.env.APP_URL! },
    });

    const apiClient = new APIClient(apiContext);
    const authClient = apiClient.auth;

    const response = await authClient.signIn(user);
    await expect(response, `Sign in as ${user.email} failed`).toBeOK();

    await apiContext.storageState({ path: authFile });
    await apiContext.dispose();
  }
}
