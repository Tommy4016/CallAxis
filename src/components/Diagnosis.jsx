import React from 'react';

const Diagnosis = () => {
    const problems = [
        { title: "Missed Opportunities", desc: "62% of calls go to voicemail during peak hours. 85% of callers who reach voicemail do not leave a message." },
        { title: "After-Hours Leakage", desc: "Service inquiries don't stop at 5 PM. Leads that call after hours are often lost to competitors who pick up." },
        { title: "Inconsistent Handling", desc: "Front desk staff get overwhelmed, leading to rushed calls, poor qualification, and lost appointments." },
        { title: "Invisible Revenue Loss", desc: "Every missed call is a potential high-value client. The cumulative loss over a year is often six figures." }
    ];

    return (
        <section className="section" style={{ backgroundColor: '#fff' }}>
            <div className="container">
                <div style={{ maxWidth: '800px', margin: '0 auto 60px', textAlign: 'center' }}>
                    <h2 style={{ fontSize: '2.5rem', marginBottom: '16px' }}>It’s Not a Staffing Problem.<br />It’s a Systems Failure.</h2>
                    <p style={{ fontSize: '1.125rem', color: 'var(--text-secondary)' }}>
                        Most businesses try to solve missed calls by hiring more receptionists.
                        But humans can’t scale instantly, work 24/7, or answer 5 concurrent calls perfectly.
                    </p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '32px' }}>
                    {problems.map((prob, i) => (
                        <div key={i} style={{ padding: '32px', backgroundColor: '#F8FAFC', borderRadius: '12px', borderLeft: '4px solid var(--brand-accent)' }}>
                            <h3 style={{ fontSize: '1.25rem', marginBottom: '12px' }}>{prob.title}</h3>
                            <p style={{ color: 'var(--text-secondary)' }}>{prob.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Diagnosis;
