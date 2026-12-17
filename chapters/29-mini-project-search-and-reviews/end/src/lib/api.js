// The address of the mock API
const API = "http://localhost:4002";

// Trails, filtered by the options
export async function fetchTrails(options = {}) {
  const params = new URLSearchParams();
  for (const [name, value] of Object.entries(options)) {
    // Skip what is missing or empty
    if (value) params.set(name, String(value));
  }
  const response = await fetch(`${API}/trails?${params}`);
  return response.json();
}

// One trail, or null
export async function fetchTrail(slug) {
  const response = await fetch(`${API}/trails/${slug}`);
  if (!response.ok) return null;
  return response.json();
}

// The reviews of a trail
export async function fetchReviews(slug) {
  const response = await fetch(`${API}/reviews?trail=${slug}`);
  return response.json();
}
