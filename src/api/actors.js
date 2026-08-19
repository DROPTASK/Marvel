/**
 * src/api/actors.js
 * Resource endpoints for real-world actors.
 */
import { apiGet, toQueryString, withMockFallback } from './client';

const mockLoader = () => import('../data/actors.mock.json').then(m => m.default);

export async function getActors(filters = {}) {
  return withMockFallback(
    () => apiGet(`/actors${toQueryString(filters)}`),
    async () => {
      const data = await mockLoader();
      return data.actors;
    }
  );
}

export async function getActorBySlug(slug) {
  return withMockFallback(
    () => apiGet(`/actors/${slug}`),
    async () => {
      const data = await mockLoader();
      return data.actors.find(a => a.slug === slug);
    }
  );
}

/**
 * Returns all roles an actor has played (handles recasts, multiversal variants, etc.)
 */
export async function getActorPortrayals(slug) {
  return apiGet(`/actors/${slug}/portrayals`);
}
