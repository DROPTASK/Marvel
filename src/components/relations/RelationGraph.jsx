import React, { useState, useMemo } from 'react';
import RelationNode from './RelationNode';
import RelationEdgeLegend from './RelationEdgeLegend';
import ParallelogramPanel from '../layout/ParallelogramPanel';

const EDGE_COLORS = {
  family: '#d4af37',
  romantic_partner: '#e0141d',
  spouse: '#e0141d',
  rival: '#630a0f',
  enemy: '#630a0f',
  ally: '#f2f2f2',
  teammate: '#f2f2f2',
  friend: '#f2f2f2',
};

export default function RelationGraph({ graphData = { nodes: [], links: [] } }) {
  const [selectedNode, setSelectedNode] = useState(null);

  // Position calculation fallback or layout simulation
  const layoutNodes = useMemo(() => {
    const total = graphData.nodes.length || 1;
    const width = 800;
    const height = 600;
    const centerX = width / 2;
    const centerY = height / 2;
    const radius = Math.min(width, height) * 0.38;

    return graphData.nodes.map((node, i) => {
      const angle = (i / total) * 2 * Math.PI;
      return {
        ...node,
        x: node.x || centerX + radius * Math.cos(angle),
        y: node.y || centerY + radius * Math.sin(angle),
      };
    });
  }, [graphData.nodes]);

  const nodeMap = useMemo(() => {
    return new Map(layoutNodes.map((n) => [n.id, n]));
  }, [layoutNodes]);

  return (
    <div className="relation-graph-viewport">
      <RelationEdgeLegend />

      <svg
        viewBox="0 0 800 600"
        className="relation-svg-canvas"
        preserveAspectRatio="xMidYMid meet"
      >
        {/* Render Connection Edges */}
        <g className="graph-links-layer">
          {graphData.links.map((link, idx) => {
            const source = nodeMap.get(link.source);
            const target = nodeMap.get(link.target);
            if (!source || !target) return null;

            const strokeColor = EDGE_COLORS[link.type] || '#555555';

            return (
              <line
                key={`edge-${idx}`}
                x1={source.x}
                y1={source.y}
                x2={target.x}
                y2={target.y}
                stroke={strokeColor}
                strokeWidth={selectedNode && (selectedNode.id === source.id || selectedNode.id === target.id) ? 2.5 : 1}
                strokeDasharray={link.isMutual ? 'none' : '4,2'}
                opacity={selectedNode && (selectedNode.id !== source.id && selectedNode.id !== target.id) ? 0.2 : 0.8}
              />
            );
          })}
        </g>

        {/* Render Beings / Nodes */}
        <g className="graph-nodes-layer">
          {layoutNodes.map((node) => (
            <RelationNode
              key={node.id}
              node={node}
              isSelected={selectedNode?.id === node.id}
              onClick={(n) => setSelectedNode(n)}
            />
          ))}
        </g>
      </svg>

      {/* Selected Node Details Drawer */}
      {selectedNode && (
        <ParallelogramPanel className="selected-node-inspector" accent="red">
          <h4>{selectedNode.name}</h4>
          <p>TYPE: {selectedNode.type?.toUpperCase()}</p>
          <button
            className="btn-link"
            onClick={() => (window.location.href = `/characters/${selectedNode.slug}`)}
          >
            VIEW FULL DOSSIER →
          </button>
          <button className="btn-close" onClick={() => setSelectedNode(null)}>✕</button>
        </ParallelogramPanel>
      )}
    </div>
  );
}
