// Only paths of our own site, never another site
export function safeNext(value) {
  const path = String(value ?? "");
  return path.startsWith("/") && !path.startsWith("//") ? path : "/account";
}
