// The address of the mock API
const API = "http://localhost:4002";

// All the trails
export async function fetchTrails() {
  const response = await fetch(`${API}/trails`);
  return response.json();
}

// The weather of a region, after an optional delay
export async function fetchWeather(region, delay = 0) {
  const response = await fetch(`${API}/weather?region=${region}&delay=${delay}`);
  // A failed call must not look like data
  if (!response.ok) throw new Error(`Weather API: ${response.status}`);
  return response.json();
}

// The conditions of every trail (optional delay)
export async function fetchConditions(delay = 0) {
  const response = await fetch(`${API}/conditions?delay=${delay}`);
  if (!response.ok) throw new Error(`Conditions API: ${response.status}`);
  return response.json();
}

// A counter that grows with every real call
export async function fetchCount(key) {
  const response = await fetch(`${API}/count?key=${key}`);
  return response.json();
}
