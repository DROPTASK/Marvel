import React from 'react';

export default function Tag({ label, variant = 'default', size = 'md' }) {
  const variantClass = `tag-${variant}`; // default, gold, red, dark, neon
  const sizeClass = `tag-${size}`; // sm, md, lg

  return (
    <span className={`hud-tag ${variantClass} ${sizeClass}`}>
      <span className="tag-inner">{label}</span>
    </span>
  );
}
