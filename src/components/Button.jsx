import React from 'react';

const Button = ({ children, onClick, className = '', style = {} }) => {
  const defaultStyles = {
    backgroundColor: 'var(--brand-primary)',
    color: '#fff',
    padding: '12px 24px',
    borderRadius: 'var(--radius-md)',
    fontWeight: '500',
    fontSize: '1rem',
    border: 'none',
    cursor: 'pointer',
    transition: 'opacity 0.2s ease'
  };

  return (
    <button
      onClick={onClick}
      className={`btn-primary ${className}`}
      style={{ ...defaultStyles, ...style }}
    >
      {children}
    </button>
  );
};

export default Button;
