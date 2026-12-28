import type { UserCredentials, UserData } from "@interfaces/UserInterface";
import { defaultUsers } from "@dataGenerator/defaultUsers";

export const adminUser = defaultUsers.admin;
export const studentUser = defaultUsers.student;

export const messages = {
  invalidCredentials: "Неправильний email або пароль",
};

export const invalidSignInParamTests = [
  {
    testId: 1,
    suffix: "with wrong password",
    getCredentials: (user: UserData): UserCredentials => ({
      email: user.email,
      password: "WrongPass-2026!",
    }),
    errorMessage: messages.invalidCredentials,
  },
  {
    testId: 2,
    suffix: "with unregistered email",
    getCredentials: (user: UserData): UserCredentials => ({
      email: `unknown.${user.email}`,
      password: user.password,
    }),
    errorMessage: messages.invalidCredentials,
  },
];
