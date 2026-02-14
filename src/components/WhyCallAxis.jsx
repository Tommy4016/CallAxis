import React from 'react';

const WhyCallAxis = () => {
    return (
        <section className="section" style={{ backgroundColor: '#fff' }}>
            <div className="container" style={{ textAlign: 'center', maxWidth: '800px' }}>
                <h2 style={{ fontSize: '2.5rem', marginBottom: '40px' }}>Engineered for Operations</h2>
                <div style={{ display: 'grid', gap: '32px', textAlign: 'left' }}>
                    <div style={{ display: 'flex', gap: '24px' }}>
                        <div style={{ flexShrink: 0, width: '48px', height: '48px', borderRadius: '50%', backgroundColor: '#F1F5F9', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>1</div>
                        <div>
                            <h3 style={{ fontSize: '1.25rem', marginBottom: '8px' }}>Infrastructure, Not Just Software</h3>
                            <p style={{ color: 'var(--text-secondary)' }}>We don't just give you a login. We map your improved call flows, configure the AI behavior, and integrate it into your existing CRM.</p>
                        </div>
                    </div>
                    <div style={{ display: 'flex', gap: '24px' }}>
                        <div style={{ flexShrink: 0, width: '48px', height: '48px', borderRadius: '50%', backgroundColor: '#F1F5F9', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>2</div>
                        <div>
                            <h3 style={{ fontSize: '1.25rem', marginBottom: '8px' }}>Specialized Focus</h3>
                            <p style={{ color: 'var(--text-secondary)' }}>We only do inbound call automation for service businesses. We don't do social media, SEO, or generic chatbots.</p>
                        </div>
                    </div>
                    <div style={{ display: 'flex', gap: '24px' }}>
                        <div style={{ flexShrink: 0, width: '48px', height: '48px', borderRadius: '50%', backgroundColor: '#F1F5F9', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>3</div>
                        <div>
                            <h3 style={{ fontSize: '1.25rem', marginBottom: '8px' }}>Outcome Driven</h3>
                            <p style={{ color: 'var(--text-secondary)' }}>Our goal is booked appointments and qualified leads, not just answering calls.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WhyCallAxis;
