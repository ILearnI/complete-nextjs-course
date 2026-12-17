// The errors of a sign up, by field
export function validateSignUp({ name, email, password }) {
  const errors = {};
  if (name.length < 2) errors.name = "Enter your name";
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) errors.email = "Enter a valid email";
  if (password.length < 8) errors.password = "Use at least 8 characters";
  return errors;
}
