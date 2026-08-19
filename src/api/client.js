/**
 * src/api/client.js
 * The singular transport layer for the Marvel India frontend.
 */

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';
const IS_DEV = import.meta.env.DEV;

export class ApiError extends Error {
  constructor(status, message, data = null) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.data = data;
  }
}

/**
 * Drops null, undefined, or empty string values from an object,
 * then serializes it to a URL query string.
 */
export function toQueryString(params = {}) {
  const cleanParams = Object.fromEntries(
    Object.entries(params).filter(([_, v]) => v !== null && v !== undefined && v !== '')
  );
  const qs = new URLSearchParams(cleanParams).toString();
  return qs ? `?${qs}` : '';
}

async function request(path, options = {}) {
  const url = `${API_BASE_URL}${path}`;
  const config = {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  };

  const response = await fetch(url, config);

  if (!response.ok) {
    let errorData = null;
    let errorMessage = response.statusText;
    try {
      errorData = await response.json();
      errorMessage = errorData.message || errorMessage;
    } catch {
      errorMessage = await response.text() || errorMessage;
    }
    throw new ApiError(response.status, `API Error [${response.status}]: ${errorMessage}`, errorData);
  }

  // Handle empty 204 No Content responses safely
  if (response.status === 204) return null;
  return response.json();
}

export const apiGet = (path) => request(path, { method: 'GET' });
export const apiPost = (path, body) => request(path, { method: 'POST', body: JSON.stringify(body) });
export const apiPatch = (path, body) => request(path, { method: 'PATCH', body: JSON.stringify(body) });
export const apiDelete = (path) => request(path, { method: 'DELETE' });

/**
 * Executes a live API call. If it fails (network error or 5xx), 
 * and we are in development mode, it attempts to resolve via the mock loader.
 */
export async function withMockFallback(liveCall, mockLoader) {
  try {
    return await liveCall();
  } catch (error) {
    // Only fallback if in dev, and it's a network failure or server error
    // Don't fallback on 404s (Not Found) or 400s (Bad Request)
    const isNetworkOrServerError = !error.status || error.status >= 500;
    
    if (IS_DEV && isNetworkOrServerError && mockLoader) {
      console.warn(`[Mock Fallback] Live API failed, loading mock data. Reason: ${error.message}`);
      try {
        const mockData = await mockLoader();
        return mockData;
      } catch (mockError) {
        console.error('[Mock Fallback] Failed to load mock data:', mockError);
        throw error; // throw original live error if mock also fails
      }
    }
    throw error;
  }
}
