import React from 'react';

export default function ResurrectionTag({ method = 'Hulk Snap', timestamp = '2023' }) {
  return (
    <div className="resurrection-tag-box">
      <span className="resurrection-glyph">▲</span>
      <div className="resurrection-info">
        <span className="resurrection-method">RESTORED VIA: {method.toUpperCase()}</span>
        <span className="resurrection-time">ERA: {timestamp}</span>
      </div>
    </div>
  );
}
