import React from 'react';

export default function RelationNode({ node, isSelected, onClick }) {
  const { x, y, name, type } = node;

  return (
    <g
      transform={`translate(${x},${y})`}
      onClick={() => onClick(node)}
      className={`graph-node-group ${isSelected ? 'node-selected' : ''}`}
      style={{ cursor: 'pointer' }}
    >
      <circle
        r={isSelected ? 18 : 12}
        className={`node-circle node-type-${type || 'organic'}`}
      />
      <text
        dy={26}
        textAnchor="middle"
        className="node-label"
      >
        {name}
      </text>
    </g>
  );
}
