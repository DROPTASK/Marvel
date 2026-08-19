/**
 * src/api/teams.js
 * Resource endpoints for Organizations (Teams, Agencies, Corporations).
 */
import { apiGet, toQueryString } from './client';

export async function getTeams(filters = {}) {
  return apiGet(`/organizations${toQueryString(filters)}`);
}

export async function getTeamBySlug(slug) {
  return apiGet(`/organizations/${slug}`);
}

/**
 * Retrieves the historical and active roster of an organization via the memberships table.
 */
export async function getTeamRoster(slug) {
  return apiGet(`/organizations/${slug}/roster`);
}
