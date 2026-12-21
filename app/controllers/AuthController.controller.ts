import { BaseController } from "./BaseController.controller";
import type { UserCredentials, UserData } from "@interfaces/UserInterface.interface";

export class AuthController extends BaseController {
  async signUp(userData: UserData) {
    const response = await this.request.post("/api/auth/sign-up", {
      data: userData,
    });
    return response;
  }

  async signIn(credentials: UserCredentials) {
    const response = await this.request.post("/api/auth/sign-in", {
      data: credentials,
    });
    return response;
  }

  async signOut() {
    const response = await this.request.post("/api/auth/sign-out");
    return response;
  }
}
