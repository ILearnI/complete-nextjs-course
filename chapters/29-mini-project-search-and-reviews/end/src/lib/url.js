// A param can be a list: take the first value
export function first(value) {
  return Array.isArray(value) ? value[0] : value;
}

// A value from the allowed ones, or nothing
export function pick(value, allowed) {
  const one = first(value);
  return allowed.includes(one) ? one : undefined;
}

// A page number: a whole number from 1, or 1
export function toPage(value) {
  const number = Number(first(value));
  return Number.isInteger(number) && number > 0 ? number : 1;
}

// The address with the params and the changes
export function withParams(current, changes, path = "/trails") {
  const merged = { ...current, page: undefined, ...changes };
  const query = new URLSearchParams();
  for (const [name, value] of Object.entries(merged)) {
    // An empty value removes the param
    if (value) query.set(name, String(first(value)));
  }
  const text = query.toString();
  return text ? `${path}?${text}` : path;
}
