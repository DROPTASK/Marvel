import { useMemo } from 'react';
import { buildGraphFromRows } from '../api/relations';

/**
 * Hook to build graph visualization data locally on detail pages.
 * Useful when you already fetched a character and their relationships, 
 * and want to render a mini-graph without pinging the global /graph endpoint.
 */
export function useRelationGraph(beingsArray = [], relationshipsArray = []) {
  const graphData = useMemo(() => {
    if (!beingsArray.length || !relationshipsArray.length) {
      return { nodes: [], links: [] };
    }
    return buildGraphFromRows(beingsArray, relationshipsArray);
  }, [beingsArray, relationshipsArray]);

  return graphData;
}
