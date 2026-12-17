import assert from "node:assert/strict";

const base = "http://localhost:3000";
const stamp = Date.now();
let passed = 0;

// One line for each check
function check(name, condition) {
  assert.ok(condition, name);
  passed += 1;
  console.log(`ok  ${name}`);
}

// A person, with the cookie that the server gives
const newVisitor = () => ({ cookie: "" });

// GET a page, without following redirects
async function get(who, path) {
  const response = await fetch(base + path, {
    headers: { cookie: who.cookie },
    redirect: "manual",
  });
  const html = await response.text();
  const location = response.headers.get("location");
  return { status: response.status, location, html };
}

// POST a form, with the hidden action fields
async function submit(who, page, fields) {
  const { html } = await get(who, page);
  const form = new FormData();
  const hidden = /<input type="hidden" name="(\$ACTION[^"]*)"(?: value="([^"]*)")?/g;
  for (const [, name, value = ""] of html.matchAll(hidden)) {
    form.append(name, value.replaceAll("&quot;", '"'));
  }
  for (const [name, value] of Object.entries(fields)) form.append(name, value);
  const headers = { cookie: who.cookie };
  const response = await fetch(base + page, {
    method: "POST",
    body: form,
    headers,
    redirect: "manual",
  });
  // Keep the session cookie that the server sets
  const set = response.headers.getSetCookie()[0];
  if (set) who.cookie = set.split(";")[0];
  const text = await response.text();
  const location = response.headers.get("location");
  return { status: response.status, location, html: text };
}

// The id of the save action, from the page code
async function findSaveActionId() {
  const page = await get(newVisitor(), "/trails/alpine-lake");
  for (const src of new Set(page.html.match(/\/_next\/static\/chunks\/[^"]+\.js/g))) {
    const code = await (await fetch(base + src)).text();
    const found = code.match(/createServerReference\)\("([0-9a-f]+)"[^)]*"saveTrail"\)/);
    if (found) return found[1];
  }
  throw new Error("The save action was not found");
}

// Call the save action by hand, as the browser does
async function save(who, id, slug, saved) {
  const headers = {
    cookie: who.cookie,
    "next-action": id,
    "content-type": "text/plain;charset=UTF-8",
  };
  const body = JSON.stringify([slug, saved]);
  const url = `${base}/trails/${slug}`;
  await fetch(url, { method: "POST", headers, body, redirect: "manual" });
}

const maya = newVisitor();
const tom = newVisitor();
const mayaEmail = `maya-${stamp}@example.com`;
const password = "Trail-Pass-42";

// A visitor, and the private page
let result = await get(newVisitor(), "/account");
check("a visitor is sent to the login", result.location?.includes("/login?next="));

// Sign up, and the account page
result = await submit(maya, "/signup", { name: "Maya", email: mayaEmail, password });
check("sign up goes to the account", result.location === "/account");
result = await get(maya, "/account");
check("the account shows the name", result.html.includes("Signed in as Maya"));

// The same email, and a wrong password
result = await submit(newVisitor(), "/signup", { name: "Maya", email: mayaEmail, password });
check("the same email is refused", result.html.includes("already registered"));
result = await submit(newVisitor(), "/login", { email: mayaEmail, password: "nope" });
check("a wrong password is refused", result.html.includes("Wrong email or password"));

// Saving trails, by hand
const id = await findSaveActionId();
await save(maya, id, "alpine-lake", true);
result = await get(maya, "/saved");
check("a saved trail is listed", result.html.includes("Alpine Lake Loop"));

// Another person, and the same list
await submit(tom, "/signup", { name: "Tom", email: `tom-${stamp}@example.com`, password });
result = await get(tom, "/saved");
check("another person sees an empty list", result.html.includes("not saved any trail"));
await save(tom, id, "granite-peak", true);
result = await get(maya, "/saved");
const html = result.html;
const untouched = html.includes("Alpine Lake") && !html.includes("Granite Peak");
check("one person cannot change the list of another", untouched);

// A visitor, an unknown trail, and unsave
await save(newVisitor(), id, "ridge-line", true);
await save(maya, id, "not-a-trail", true);
result = await get(maya, "/saved");
const nothing = !result.html.includes("Ridge Line");
check("a visitor and an unknown trail change nothing", nothing);
await save(maya, id, "alpine-lake", false);
result = await get(maya, "/saved");
check("an unsaved trail leaves the list", result.html.includes("not saved any trail"));

console.log(`${passed} checks passed`);
