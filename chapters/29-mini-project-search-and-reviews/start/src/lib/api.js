// The address of the mock API
const API = "http://localhost:4002";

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
