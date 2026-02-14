import React from 'react';
import { motion } from 'framer-motion';
import { XCircle, AlertTriangle, ArrowDown } from 'lucide-react';

const PainPoint = ({ icon: Icon, title, desc, delay }) => (
    <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay }}
        className="card"
        style={{
            display: 'flex',
            alignItems: 'flex-start',
            gap: '16px',
            backgroundColor: 'rgba(239, 68, 68, 0.05)',
            borderColor: 'rgba(239, 68, 68, 0.2)'
        }}
    >
        <div style={{
            padding: '8px',
            borderRadius: '8px',
            backgroundColor: 'rgba(239, 68, 68, 0.1)',
            color: 'var(--brand-danger)',
            flexShrink: 0
        }}>
            <Icon size={20} />
        </div>
        <div>
            <h4 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '8px', color: 'var(--text-primary)' }}>{title}</h4>
            <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: '1.5' }}>{desc}</p>
        </div>
    </motion.div>
);

const Diagnosis = () => {
    return (
        <section className="section" style={{ backgroundColor: 'var(--bg-primary)' }}>
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: '60px' }}>
                    <div className="badge" style={{ borderColor: 'rgba(239, 68, 68, 0.3)', color: 'var(--brand-danger)', backgroundColor: 'rgba(239, 68, 68, 0.1)' }}>
                        <AlertTriangle size={14} style={{ marginRight: '6px' }} /> System Failure
                    </div>
                    <h2 style={{ fontSize: 'var(--heading-lg)', marginBottom: '24px' }}>Where Manual Systems <span style={{ color: 'var(--brand-danger)' }}>Break Down</span></h2>
                    <p style={{ fontSize: '1.125rem', color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto' }}>
                        Traditional reception models are single-threaded and prone to latency.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    <PainPoint
                        icon={XCircle}
                        title="62% Unanswered Calls"
                        desc="Front desk staff are busy or out of office. Voicemail is a dead end where leads go to die."
                        delay={0.1}
                    />
                    <PainPoint
                        icon={ArrowDown}
                        title="Latency = Lost Revenue"
                        desc="Every minute of delay in response reduces conversion probability by 10x. Speed is the only currency."
                        delay={0.2}
                    />
                    <PainPoint
                        icon={AlertTriangle}
                        title="Unqualified Booking"
                        desc="Calendar filled with low-intent prospects or spam, wasting valuable operational hours."
                        delay={0.3}
                    />
                </div>
            </div>
        </section>
    );
};

export default Diagnosis;
