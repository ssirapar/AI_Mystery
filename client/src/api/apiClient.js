export async function requestJson(path, options = {}) {
  let response;
  try {
    response = await fetch(path, {
      ...options,
      headers: { 'Content-Type': 'application/json', ...(options.headers || {}) }
    });
  } catch {
    throw new Error('Could not reach the mystery server. Start the API and try again.');
  }

  const body = await response.text();
  let data = null;
  if (body.trim()) {
    try {
      data = JSON.parse(body);
    } catch {
      throw new Error(`The server returned an unreadable response (HTTP ${response.status}).`);
    }
  }

  if (!response.ok) {
    throw new Error(data?.error?.message || `The server could not complete the request (HTTP ${response.status}).`);
  }
  if (!data || typeof data !== 'object') {
    throw new Error('The server returned an empty response. Please try again.');
  }
  return data;
}
