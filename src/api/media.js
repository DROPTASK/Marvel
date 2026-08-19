/**
 * src/api/media.js
 * Resource endpoints for Movies, Shows, and Sagas/Phases.
 */
import { apiGet, toQueryString, withMockFallback } from './client';

const mockLoader = () => import('../data/media.mock.json').then(m => m.default);

export async function getMedia(filters = {}) {
  return withMockFallback(
    () => apiGet(`/media${toQueryString(filters)}`),
    async () => {
      const data = await mockLoader();
      return data.media;
    }
  );
}

export async function getSagasAndPhases() {
  return apiGet(`/sagas-phases`);
}

export async function getMediaBySlug(slug) {
  return withMockFallback(
    () => apiGet(`/media/${slug}`),
    async () => {
      const data = await mockLoader();
      return data.media.find(m => m.slug === slug);
    }
  );
}

/**
 * Reverse of appearances/portrayals. Returns the cast for a specific media slug.
 */
export async function getMediaCast(slug) {
  return apiGet(`/media/${slug}/cast`);
}

export async function getMediaEvents(slug) {
  return apiGet(`/media/${slug}/events`);
}
