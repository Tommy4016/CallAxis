import React from 'react';

const SystemNode = ({ title, desc }) => (
    <div style={{
        border: '1px solid #E2E8F0',
        borderRadius: '12px',
        padding: '24px',
        textAlign: 'center',
        backgroundColor: '#fff',
        width: '240px',
        position: 'relative',
        zIndex: 2,
        boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.05)'
    }}>
        <h4 style={{ fontWeight: '700', marginBottom: '8px' }}>{title}</h4>
        <p style={{ fontSize: '0.9rem', color: '#64748B' }}>{desc}</p>
    </div>
);

const Arrow = () => (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 16px', color: '#CBD5E1' }}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 12h14M12 5l7 7-7 7" />
        </svg>
    </div>
);

const System = () => {
    return (
        <section className="section" style={{ backgroundColor: '#F8FAFC' }}>
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: '60px' }}>
                    <h2 style={{ fontSize: '2.5rem', marginBottom: '16px' }}>The CallAxis Architecture</h2>
                    <p style={{ fontSize: '1.125rem', color: 'var(--text-secondary)' }}>
                        A complete inbound automation infrastructure that operates 24/7.
                    </p>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center', gap: '20px' }}>
                    <SystemNode title="Inbound Call" desc="Instant pickup, zero hold time." />
                    <Arrow />
                    <SystemNode title="AI Receptionist" desc="Natural conversation, 24/7 availability." />
                    <Arrow />
                    <SystemNode title="Intelligent Qualify" desc="Filters leads based on your criteria." />
                    <Arrow />
                    <SystemNode title="Auto-Booking" desc="Direct calendar sync & confirmation." />
                </div>

                <div style={{ textAlign: 'center', marginTop: '60px' }}>
                    <div style={{
                        display: 'inline-block',
                        padding: '16px 32px',
                        backgroundColor: '#fff',
                        border: '1px solid #E2E8F0',
                        borderRadius: '8px',
                        color: '#334155',
                        fontWeight: '500'
                    }}>
                        Integrates with: Salesforce, HubSpot, Clio, Jane, and more.
                    </div>
                </div>
            </div>
        </section>
    );
};

export default System;
