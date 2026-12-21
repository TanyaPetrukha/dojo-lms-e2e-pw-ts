import { existsSync, mkdirSync, renameSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { expect, request, type APIResponse } from "@playwright/test";
import { APIClient } from "@controllers/APIClient";
import { defaultUsers } from "./users.data";

const authFiles = {
  admin: ".auth/admin.json",
  student: ".auth/student.json",
};

type SessionRole = keyof typeof authFiles;

export async function retryWhileServerBusy(sendRequest: () => Promise<APIResponse>) {
  let response!: APIResponse;
  await expect(async () => {
    response = await sendRequest();
    expect(response.status(), "Server is busy").not.toBe(429);
  }).toPass({ intervals: [500, 1_000, 2_000], timeout: 15_000 });
  return response;
}

async function isSessionValid(role: SessionRole) {
  const apiContext = await request.newContext({
    baseURL: process.env.APP_URL,
    storageState: authFiles[role],
  });
  const response =
    role === "admin"
      ? await new APIClient(apiContext).courses.getAdminCourses()
      : await apiContext.get("/dashboard", { maxRedirects: 0 });
  const isValid = response.status() === 200;
  await apiContext.dispose();
  return isValid;
}

async function signInAndSave(role: SessionRole) {
  const user = defaultUsers[role];
  const authFile = authFiles[role];
  const apiContext = await request.newContext({
    baseURL: process.env.APP_URL,
    extraHTTPHeaders: { origin: process.env.APP_URL! },
  });
  const authClient = new APIClient(apiContext).auth;
  const response = await retryWhileServerBusy(() => authClient.signIn(user));
  await expect(response, `Sign in as ${user.email} failed`).toBeOK();
  const storageState = await apiContext.storageState();
  await apiContext.dispose();

  // Temp file + rename, so a parallel test never reads a half-written file
  mkdirSync(dirname(authFile), { recursive: true });
  const tempFile = `${authFile}.${process.pid}-${Date.now()}.tmp`;
  writeFileSync(tempFile, JSON.stringify(storageState, null, 2));
  renameSync(tempFile, authFile);
}

export async function getValidSession(role: SessionRole) {
  if (!existsSync(authFiles[role]) || !(await isSessionValid(role))) {
    await signInAndSave(role);
  }
  return authFiles[role];
}
