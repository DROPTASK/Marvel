import React from 'react';

/**
 * Reusable skewed HUD container.
 * @param {string} accent - 'red' | 'gold' | 'muted'
 * @param {boolean} interactive - whether to enable hover glow/translate
 * @param {string} glow - custom glow override
 */
export default function ParallelogramPanel({
  children,
  className = '',
  accent = 'red',
  interactive = false,
  onClick,
  style = {},
  ...props
}) {
  const accentClass = accent === 'gold' 
    ? 'border-gold shadow-gold' 
    : accent === 'muted' 
    ? 'border-muted' 
    : 'border-red';

  return (
    <div
      onClick={onClick}
      style={style}
      className={`parallelogram ${interactive ? 'interactive' : ''} ${accentClass} ${className}`}
      {...props}
    >
      <div className="parallelogram-inner">
        {children}
      </div>
    </div>
  );
}
