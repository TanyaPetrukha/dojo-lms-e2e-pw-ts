import { expect } from "@fixtures/fixtures";
import { createUserData } from "@dataGenerator/UserFactory";
import { defaultUsers } from "@dataGenerator/defaultUsers";
import type { SignUpPage } from "@pages/SignUpPage/SignUpPage";

export const messages = {
  emailAlreadyRegistered: "Цей email уже зареєстровано",
  invalidEmail: "Вкажіть коректний email",
};

export const validUser = createUserData();
export const newStudentData = () => createUserData();

const expectFieldInvalid =
  (field: "email" | "password", rule: "typeMismatch" | "tooShort") => async (signUpPage: SignUpPage) => {
    const isRuleViolated = await signUpPage.getFieldValidity(field, rule);
    expect(isRuleViolated).toBe(true);
  };

const expectServerError = (message: string) => async (signUpPage: SignUpPage) => {
  await expect(signUpPage.locators.errorAlertLocator).toHaveText(message);
  await expect(signUpPage.locators.headingLocator).toBeVisible();
};

export const invalidSignUpParamTests = [
  {
    testId: 1,
    suffix: "with email without @",
    email: "plainaddress",
    password: validUser.password,
    expectError: expectFieldInvalid("email", "typeMismatch"),
  },
  {
    testId: 2,
    suffix: "with email without domain",
    email: "user@",
    password: validUser.password,
    expectError: expectFieldInvalid("email", "typeMismatch"),
  },
  {
    testId: 3,
    suffix: "with email without local part",
    email: "@dojo.test",
    password: validUser.password,
    expectError: expectFieldInvalid("email", "typeMismatch"),
  },
  {
    testId: 4,
    suffix: "with password shorter than 8 characters",
    email: validUser.email,
    password: "Short1!",
    expectError: expectFieldInvalid("password", "tooShort"),
  },
  {
    testId: 5,
    suffix: "with email without top-level domain",
    email: "user@dojo",
    password: validUser.password,
    expectError: expectServerError(messages.invalidEmail),
  },
  {
    testId: 6,
    suffix: "when email is already registered",
    email: defaultUsers.student.email,
    password: validUser.password,
    expectError: expectServerError(messages.emailAlreadyRegistered),
  },
];
