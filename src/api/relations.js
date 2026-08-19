/**
 * src/api/relations.js
 * Resource endpoints for the self-referential relationship network graph.
 */
import { apiGet } from './client';

/**
 * Fetches the entire relationship network (nodes = beings, edges = relationships).
 * Formatted directly for consumption by Force-directed graph libraries (e.g., D3/Vis.js).
 */
export async function getRelationGraph() {
  return apiGet(`/relationships/graph`);
}

/**
 * Synchronous Helper: If a detail page already has a subset of `beings` and their `relationships`
 * fetched from `getCharacterRelationships()`, this bypasses a network call and builds the graph locally.
 */
export function buildGraphFromRows(beingsArray, relationshipsArray) {
  return {
    nodes: beingsArray.map(b => ({
      id: b.id,
      slug: b.slug,
      name: b.primary_name,
      type: b.being_type
    })),
    links: relationshipsArray.map(r => ({
      source: r.being_a_id,
      target: r.being_b_id,
      type: r.relationship_type,
      isMutual: r.is_mutual
    }))
  };
}
