import React from 'react';
import { motion } from 'framer-motion';
import { Stethoscope, Scale, Briefcase, Building2, ChevronRight } from 'lucide-react';

const CaseCard = ({ icon: Icon, title, scenario, result, delay }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay }}
        className="card"
        style={{ display: 'flex', flexDirection: 'column', gap: '20px', height: '100%' }}
    >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div style={{
                padding: '12px',
                borderRadius: '12px',
                backgroundColor: 'var(--bg-secondary)',
                color: 'var(--brand-primary)',
                border: '1px solid var(--border-light)'
            }}>
                <Icon size={24} />
            </div>
            <div className="badge" style={{ marginBottom: 0, fontSize: '0.7rem' }}>
                <span className="text-accent">Sector Specific Logic</span>
            </div>
        </div>

        <div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '8px', color: 'var(--text-primary)' }}>{title}</h3>
            <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: '1.6', marginBottom: '16px' }}>{scenario}</p>
        </div>

        <div style={{
            marginTop: 'auto',
            paddingTop: '16px',
            borderTop: '1px solid var(--border-light)',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            fontSize: '0.875rem',
            fontWeight: '600',
            color: 'var(--brand-accent)'
        }}>
            <ChevronRight size={16} /> {result}
        </div>
    </motion.div>
);

const UseCases = () => {
    return (
        <section className="section bg-grid" style={{ backgroundColor: 'var(--bg-primary)' }}>
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: '80px' }}>
                    <h2 style={{ fontSize: 'var(--heading-lg)', marginBottom: '24px' }}>Proven <span className="text-accent">Deployments</span></h2>
                    <p style={{ fontSize: '1.125rem', color: 'var(--text-secondary)' }}>Pre-configured logic flows for high-volume service industries.</p>
                </div>

                <div className="grid md:grid-cols-4 gap-6">
                    <CaseCard
                        icon={Stethoscope}
                        title="Medical Clinics"
                        scenario="Patient calls to book appointment but doesn't have insurance details handy."
                        result="AI schedules provisional slot & sends SMS intake form."
                        delay={0.1}
                    />
                    <CaseCard
                        icon={Scale}
                        title="Law Firms"
                        scenario="Lead calls about a potential case. Needs immediate conflict check."
                        result="AI screens case type, budget & timeline before passing to intake."
                        delay={0.2}
                    />
                    <CaseCard
                        icon={Building2}
                        title="Property Mgmt"
                        scenario="Tenant calls at 2 AM with a water leak emergency."
                        result="AI detects urgency, dispatches vendor, logs ticket instantly."
                        delay={0.3}
                    />
                    <CaseCard
                        icon={Briefcase}
                        title="Home Services"
                        scenario="Homeowner needs quote for HVAC repair. Shopping around."
                        result="AI quotes price range, books dispatch, takes deposit."
                        delay={0.4}
                    />
                </div>
            </div>
        </section>
    );
};

export default UseCases;
