import { signToken } from "../src/lib/session-token.js";

// A cookie for a user id, valid for a day
const userId = Number(process.env.USER_ID ?? 1);
const expires = new Date(Date.now() + 24 * 60 * 60 * 1000);
console.log(`session=${await signToken(userId, expires)}`);
