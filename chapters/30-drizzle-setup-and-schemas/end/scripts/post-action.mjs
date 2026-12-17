// The page, and the fields: name=value
const [page, ...pairs] = process.argv.slice(2);
const base = "http://localhost:3000";
const cookie = process.env.COOKIE ?? "";

// 1. Get the page, find the action id
const html = await (await fetch(`${base}${page}`)).text();
const id = html.match(/\$ACTION_ID_[0-9a-f]+/)[0];

// 2. Build the body from the pairs
const form = new FormData();
form.append(id, "");
for (const pair of pairs) {
  const [name, ...value] = pair.split("=");
  form.append(name, value.join("="));
}

// 3. Send it, with the cookie
const response = await fetch(`${base}${page}`, {
  method: "POST",
  body: form,
  headers: { cookie },
});
console.log(response.status);
