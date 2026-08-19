import React from 'react';

export default function ParallelogramButton({
  children,
  onClick,
  variant = 'primary', // 'primary' | 'secondary' | 'gold' | 'danger'
  size = 'md',
  type = 'button',
  disabled = false,
  className = '',
  ...props
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`btn-parallelogram btn-${variant} btn-size-${size} ${className}`}
      {...props}
    >
      <span className="btn-content">{children}</span>
    </button>
  );
}
