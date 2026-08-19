/**
 * src/api/events.js
 * Resource endpoints for aggregate world data: Timeline, Doomsday, Multiverse.
 */
import { apiGet } from './client';

// Timeline
export async function getTimelineEras() {
  return apiGet(`/timeline-eras`);
}

export async function getEventsByEra(eraId) {
  return apiGet(`/events?era_id=${eraId}`);
}

export async function getEventBySlug(slug) {
  return apiGet(`/events/${slug}`);
}

export async function getEventParticipants(slug) {
  return apiGet(`/events/${slug}/participants`);
}

// Doomsday (Global Status Board)
/**
 * Returns an aggregated list of the LATEST status_changes rows across the MCU.
 * Used to power the alive/dead/snapped tracking boards.
 */
export async function getDoomsdayBoard() {
  return apiGet(`/status-changes/doomsday`);
}

// Multiverse
export async function getUniverses() {
  return apiGet(`/universes`);
}

export async function getVariantGroups() {
  return apiGet(`/variant-groups`);
}

export async function getVariantsByGroup(groupId) {
  return apiGet(`/variant-groups/${groupId}/variants`);
}
