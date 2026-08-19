/**
 * src/api/characters.js
 * Resource endpoints for Beings and their specific details.
 */
import { apiGet, toQueryString, withMockFallback } from './client';

const mockLoader = () => import('../data/characters.mock.json').then(m => m.default);

export async function getCharacters(filters = {}) {
  return withMockFallback(
    () => apiGet(`/beings${toQueryString(filters)}`),
    async () => {
      const all = await mockLoader();
      return all.beings; // Basic mock filter logic can be implemented here if needed
    }
  );
}

export async function getCharacterBySlug(slug) {
  return withMockFallback(
    () => apiGet(`/beings/${slug}`),
    async () => {
      const data = await mockLoader();
      return data.beings.find(b => b.slug === slug);
    }
  );
}

export async function getCharacterIdentities(slug) {
  return apiGet(`/beings/${slug}/identities`);
}

export async function getCharacterAppearances(slug) {
  return apiGet(`/beings/${slug}/appearances`);
}

export async function getCharacterPortrayals(slug) {
  return apiGet(`/beings/${slug}/portrayals`);
}

export async function getCharacterRelationships(slug) {
  return apiGet(`/beings/${slug}/relationships`);
}

export async function getCharacterPowers(slug) {
  return apiGet(`/beings/${slug}/powers`);
}

export async function getCharacterItems(slug) {
  return apiGet(`/beings/${slug}/items`);
}

export async function getCharacterMemberships(slug) {
  return apiGet(`/beings/${slug}/memberships`);
}

export async function getCharacterStatusHistory(slug) {
  return apiGet(`/beings/${slug}/status-history`);
}

/**
 * Status is never cached flat. We fetch the history and extract the 0th index (latest).
 */
export async function getCharacterCurrentStatus(slug) {
  const history = await getCharacterStatusHistory(slug);
  return history && history.length > 0 ? history[0] : null;
}
