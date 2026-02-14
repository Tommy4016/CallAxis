import React from 'react';

const Proof = () => {
    return (
        <section className="section" style={{ backgroundColor: '#F8F9FB', borderTop: '1px solid #E2E8F0', borderBottom: '1px solid #E2E8F0' }}>
            <div className="container" style={{ maxWidth: '1000px' }}>
                <div style={{ textAlign: 'center', marginBottom: '60px' }}>
                    <h2 style={{ fontSize: '2.5rem', marginBottom: '16px' }}> The ROI of Zero Missed Calls</h2>
                    <p style={{ fontSize: '1.125rem', color: 'var(--text-secondary)' }}>
                        Revenue leakage is invisible until you stop it.
                    </p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '40px', alignItems: 'center' }}>
                    <div style={{ backgroundColor: '#fff', padding: '32px', borderRadius: '12px', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '24px', color: '#EF4444' }}>Current State (Manual)</h3>
                        <ul style={{ listStyle: 'none', spaceY: '12px' }}>
                            <li style={{ padding: '8px 0', borderBottom: '1px solid #F1F5F9' }}>🔴 62% of calls missed or go to voicemail</li>
                            <li style={{ padding: '8px 0', borderBottom: '1px solid #F1F5F9' }}>🔴 5-minute avg hold time</li>
                            <li style={{ padding: '8px 0', borderBottom: '1px solid #F1F5F9' }}>🔴 Leads lost to competitors</li>
                            <li style={{ padding: '8px 0' }}>🔴 High payroll overhead</li>
                        </ul>
                    </div>

                    <div style={{ backgroundColor: '#fff', padding: '32px', borderRadius: '12px', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)', border: '2px solid var(--brand-accent)' }}>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '24px', color: '#10B981' }}>CallAxis System</h3>
                        <ul style={{ listStyle: 'none' }}>
                            <li style={{ padding: '8px 0', borderBottom: '1px solid #F1F5F9' }}>✅ 100% answer rate (instant)</li>
                            <li style={{ padding: '8px 0', borderBottom: '1px solid #F1F5F9' }}>✅ 0-second hold time</li>
                            <li style={{ padding: '8px 0', borderBottom: '1px solid #F1F5F9' }}>✅ Instant qualification & booking</li>
                            <li style={{ padding: '8px 0' }}>✅ 24/7 Operation at fraction of cost</li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Proof;
