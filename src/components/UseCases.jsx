import React from 'react';
import { motion } from 'framer-motion';
import { Stethoscope, Scale, Home, Wrench } from 'lucide-react';

const UseCases = () => {
    const domains = [
        {
            icon: Stethoscope,
            title: "Medical & Dental Clinics",
            scenario: "Patient inquiries, appointment bookings, rescheduling, emergency triaging.",
            result: "Reduce front-desk burnout & fill cancellations instantly."
        },
        {
            icon: Scale,
            title: "Law Firms",
            scenario: "Client intake, case qualification, consultation scheduling.",
            result: "Capture high-value cases before they call the next firm."
        },
        {
            icon: Home,
            title: "Real Estate Agencies",
            scenario: "Lead capture from property signs, open house inquiries.",
            result: "Never miss a buyer call while you're showing a property."
        },
        {
            icon: Wrench,
            title: "Home Services",
            scenario: "Emergency dispatch, quote requests, scheduling for HVAC/Plumbing.",
            result: "Book jobs 24/7 while competitors are sleeping."
        }
    ];

    return (
        <section className="section" style={{ backgroundColor: 'var(--bg-primary)' }}>
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: '80px' }}>
                    <div className="badge">Sector Specific Logic</div>
                    <h2 style={{ fontSize: 'var(--heading-lg)', marginBottom: '24px', color: 'var(--brand-primary)' }}>Engineered for High-Volume Service</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {domains.map((domain, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="card"
                            style={{
                                padding: '40px',
                                display: 'flex',
                                gap: '24px',
                                transition: 'all 0.3s var(--ease-out-expo)'
                            }}
                        >
                            <div style={{
                                width: '56px',
                                height: '56px',
                                borderRadius: '16px',
                                backgroundColor: 'var(--bg-accent-light)',
                                color: 'var(--brand-accent)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                flexShrink: 0
                            }}>
                                <domain.icon size={28} />
                            </div>
                            <div>
                                <h3 style={{ fontSize: '1.25rem', marginBottom: '12px', fontWeight: '600', color: 'var(--brand-primary)' }}>{domain.title}</h3>
                                <p style={{ color: 'var(--text-secondary)', marginBottom: '16px', lineHeight: '1.6' }}>{domain.scenario}</p>
                                <div style={{
                                    display: 'inline-block',
                                    padding: '8px 12px',
                                    backgroundColor: 'var(--bg-secondary)',
                                    borderRadius: '8px',
                                    fontSize: '0.9rem',
                                    fontWeight: '500',
                                    color: 'var(--brand-primary)'
                                }}>
                                    Result: {domain.result}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default UseCases;
