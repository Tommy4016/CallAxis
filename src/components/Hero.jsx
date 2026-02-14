import React from 'react';
import Button from './Button';

const Hero = () => {
    const scrollToCTA = () => {
        document.getElementById('cta').scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section className="hero" style={{ textAlign: 'center', padding: '120px 20px 100px', backgroundColor: 'var(--bg-secondary)' }}>
            <div className="container" style={{ maxWidth: '900px', margin: '0 auto' }}>
                <span className="badge" style={{
                    backgroundColor: '#E2E8F0',
                    color: '#475569',
                    padding: '6px 16px',
                    borderRadius: '20px',
                    fontSize: '0.875rem',
                    fontWeight: '600',
                    marginBottom: '24px',
                    display: 'inline-block'
                }}>
                    Inbound Automation Infrastructure
                </span>
                <h1 style={{
                    fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                    lineHeight: '1.1',
                    marginBottom: '24px',
                    color: 'var(--brand-primary)',
                    letterSpacing: '-0.03em'
                }}>
                    Stop Losing Revenue to <br />Missed Calls.
                </h1>
                <p style={{
                    fontSize: '1.25rem',
                    color: 'var(--text-secondary)',
                    marginBottom: '40px',
                    maxWidth: '600px',
                    marginLeft: 'auto',
                    marginRight: 'auto',
                    lineHeight: '1.6'
                }}>
                    The CallAxis System guarantees every lead is captured, qualified, and booked—24/7, without human error.
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
                    <Button onClick={scrollToCTA} style={{ fontSize: '1.125rem', padding: '16px 32px' }}>
                        Book a System Review
                    </Button>
                    <p style={{ fontSize: '0.875rem', color: 'var(--text-tertiary)' }}>
                        Specialized logic for Clinics, Firms, and Agencies.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default Hero;
