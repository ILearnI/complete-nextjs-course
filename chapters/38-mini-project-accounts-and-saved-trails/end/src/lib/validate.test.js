import { describe, expect, it } from "vitest";
import { validateSignUp } from "./validate";

const valid = { name: "Maya", email: "maya@example.com", password: "Trail-Pass-42" };

describe("validateSignUp", () => {
  it("accepts a valid sign up", () => {
    expect(validateSignUp(valid)).toEqual({});
  });

  it("refuses a name that is too short", () => {
    expect(validateSignUp({ ...valid, name: "M" })).toHaveProperty("name");
  });

  it("refuses an email that is not an email", () => {
    for (const email of ["maya", "maya@", "@example.com", "maya@example"]) {
      expect(validateSignUp({ ...valid, email })).toHaveProperty("email");
    }
  });

  it("refuses a password of less than 8 characters", () => {
    expect(validateSignUp({ ...valid, password: "short" })).toHaveProperty("password");
    expect(validateSignUp({ ...valid, password: "12345678" })).toEqual({});
  });
});
