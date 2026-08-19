/**
 * src/api/search.js
 * Resource endpoint for the unified search_index view.
 */
import { apiGet } from './client';

/**
 * Resolves a global search. Checks against characters, identities, media, actors, and organizations.
 * Returns an array of matches containing entity_kind, slug, and name.
 */
export async function resolveSearch(query) {
  if (!query || typeof query !== 'string' || query.trim().length === 0) {
    return [];
  }
  
  const encodedQuery = encodeURIComponent(query.trim());
  return apiGet(`/search?q=${encodedQuery}`);
}
