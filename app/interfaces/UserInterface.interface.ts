export type UserRole = "STUDENT" | "ADMIN";

export interface UserCredentials {
  email: string;
  password: string;
}

export interface UserData extends UserCredentials {
  name: string;
}

export interface UserInfo {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

export interface UserResponse {
  user: UserInfo;
}
