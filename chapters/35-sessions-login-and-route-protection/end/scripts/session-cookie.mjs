import { signToken } from "../src/lib/session-token.js";

// "old": a token issued five days ago
const old = process.argv[2] === "old";
const issuedAt = old ? new Date(Date.now() - 5 * 24 * 60 * 60 * 1000) : undefined;
console.log(`session=${await signToken(1, { issuedAt })}`);
