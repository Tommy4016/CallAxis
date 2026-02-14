import React from 'react';

const UseCases = () => {
    const domains = [
        { title: "Medical & Dental Clinics", scenario: "Patient inquiries, appointment bookings, rescheduling, emergency triaging.", result: "Reduce front-desk burn out." },
        { title: "Law Firms", scenario: "Client intake, case qualification, consultation scheduling.", result: "Capture high-value cases instantly." },
        { title: "Real Estate Agencies", scenario: "Lead capture from property signs, open house inquiries.", result: "Never miss a buyer call." },
        { title: "Home Services", scenario: "Emergency dispatch, quote requests, scheduling for HVAC/Plumbing.", result: "Book jobs while competitors sleep." }
    ];

    return (
        <section className="section" style={{ backgroundColor: '#fff' }}>
            <div className="container">
                <h2 style={{ fontSize: '2.5rem', marginBottom: '40px', textAlign: 'center' }}>Applications Across Industries</h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '32px' }}>
                    {domains.map((domain, i) => (
                        <div key={i} style={{ border: '1px solid #E2E8F0', padding: '32px', borderRadius: '12px', transition: 'transform 0.2s', ':hover': { transform: 'translateY(-4px)' } }}>
                            <h3 style={{ fontSize: '1.25rem', marginBottom: '12px', color: 'var(--brand-primary)' }}>{domain.title}</h3>
                            <p style={{ color: 'var(--text-secondary)', marginBottom: '16px' }}>{domain.scenario}</p>
                            <p style={{ fontWeight: '600', color: 'var(--brand-accent)' }}>{domain.result}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default UseCases;
