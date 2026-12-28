import { BaseController } from "./BaseController";
import type { UserCredentials, UserData } from "@interfaces/UserInterface";

export class AuthController extends BaseController {
  async signUp(userData: UserData) {
    const response = await this.request.post("/api/auth/sign-up", {
      data: userData,
    });
    return response;
  }

  async signIn(userCredentials: UserCredentials) {
    const response = await this.request.post("/api/auth/sign-in", {
      data: userCredentials,
    });
    return response;
  }

  async signOut() {
    const response = await this.request.post("/api/auth/sign-out");
    return response;
  }
}
