import React from 'react';
import { motion } from 'framer-motion';
import Button from './Button';

const Navigation = () => {
  const scrollToCTA = () => {
    const element = document.getElementById('cta');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      style={{
        borderBottom: '1px solid var(--border-light)',
        backgroundColor: 'rgba(255, 255, 255, 0.8)',
        backdropFilter: 'blur(12px)',
        position: 'sticky',
        top: 0,
        zIndex: 100
      }}
    >
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '80px' }}>
        <div style={{ fontSize: '1.5rem', fontWeight: '800', fontFamily: 'var(--font-display)', letterSpacing: '-0.03em', color: 'var(--brand-primary)' }}>
          CallAxis
        </div>
        <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
          <Button onClick={scrollToCTA} variant="primary" style={{ padding: '10px 20px', fontSize: '0.9rem' }}>
            Book a System Review
          </Button>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navigation;
