import React from 'react';
import Button from './Button';

const Navigation = () => {
  const scrollToCTA = () => {
    document.getElementById('cta').scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav style={{ borderBottom: '1px solid var(--border-light)', backgroundColor: '#fff', position: 'sticky', top: 0, zIndex: 100 }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '80px' }}>
        <div style={{ fontSize: '1.5rem', fontWeight: '700', fontFamily: 'var(--font-display)', letterSpacing: '-0.5px' }}>
          CallAxis
        </div>
        <Button onClick={scrollToCTA}>Book a System Review</Button>
      </div>
    </nav>
  );
};

export default Navigation;
