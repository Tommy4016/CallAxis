import React from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, Clock, Users, DollarSign } from 'lucide-react';

const Diagnosis = () => {
    const problems = [
        {
            icon: AlertCircle,
            title: "Missed Opportunities",
            desc: "62% of calls go to voicemail during peak hours. 85% of callers who reach voicemail hang up immediately."
        },
        {
            icon: Clock,
            title: "After-Hours Leakage",
            desc: "Service inquiries don't stop at 5 PM. Leads calling after hours are instantly lost to competitors who pick up."
        },
        {
            icon: Users,
            title: "Inconsistent Handling",
            desc: "Front desk staff get overwhelmed, leading to rushed interactions, poor qualification, and lost appointments."
        },
        {
            icon: DollarSign,
            title: "Invisible Revenue Loss",
            desc: "Every missed call is a lost high-value client. The cumulative loss over a single year often exceeds six figures."
        }
    ];

    return (
        <section className="section" style={{ backgroundColor: 'var(--bg-primary)' }}>
            <div className="container">
                <div style={{ maxWidth: '800px', margin: '0 auto 80px', textAlign: 'center' }}>
                    <div className="badge" style={{ background: '#FEF2F2', color: '#DC2626', borderColor: '#FECACA' }}>Critical Analysis</div>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        style={{ fontSize: 'var(--heading-lg)', marginBottom: '24px', color: 'var(--brand-primary)' }}
                    >
                        It’s Not a Staffing Problem.<br />It’s a Systems Failure.
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto' }}
                    >
                        Humans cannot scale instantly, work 24/7, or answer 5 concurrent calls perfectly.
                    </motion.p>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                    {problems.map((prob, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="card"
                            style={{
                                padding: '40px',
                                backgroundColor: 'var(--bg-secondary)',
                                border: '1px solid var(--border-light)',
                                display: 'flex',
                                alignItems: 'flex-start',
                                gap: '24px'
                            }}
                        >
                            <div style={{
                                flexShrink: 0,
                                width: '48px',
                                height: '48px',
                                borderRadius: '12px',
                                backgroundColor: '#FFF',
                                color: '#EF4444',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                border: '1px solid var(--border-light)'
                            }}>
                                <prob.icon size={24} />
                            </div>
                            <div>
                                <h3 style={{ fontSize: '1.25rem', marginBottom: '12px', fontWeight: '600', color: 'var(--brand-primary)' }}>{prob.title}</h3>
                                <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>{prob.desc}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Diagnosis;
