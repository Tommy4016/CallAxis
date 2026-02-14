import React from 'react';
import { motion } from 'framer-motion';
import { XCircle, CheckCircle } from 'lucide-react';

const Proof = () => {
    return (
        <section className="section" style={{ backgroundColor: 'var(--bg-secondary)', borderTop: '1px solid var(--border-light)', borderBottom: '1px solid var(--border-light)' }}>
            <div className="container" style={{ maxWidth: '1000px' }}>
                <div style={{ textAlign: 'center', marginBottom: '80px' }}>
                    <h2 style={{ fontSize: 'var(--heading-lg)', marginBottom: '16px', color: 'var(--brand-primary)' }}> The ROI of Zero Missed Calls</h2>
                    <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)' }}>
                        Revenue leakage is invisible until you install a system to capture it.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8 items-stretch">
                    {/* Problem State */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="card"
                        style={{ backgroundColor: '#fff', padding: '40px', borderTop: '4px solid #EF4444' }}
                    >
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '24px', color: '#EF4444', fontWeight: '600' }}>Current State (Manual)</h3>
                        <ul style={{ listStyle: 'none' }}>
                            {[
                                "62% of calls missed or go to voicemail",
                                "5-minute avg hold time",
                                "Leads lost to competitors instantly",
                                "High payroll overhead per minute"
                            ].map((item, i) => (
                                <li key={i} style={{ padding: '12px 0', borderBottom: i < 3 ? '1px solid #F1F5F9' : 'none', display: 'flex', alignItems: 'center', gap: '12px', color: 'var(--text-secondary)' }}>
                                    <XCircle size={20} color="#EF4444" /> {item}
                                </li>
                            ))}
                        </ul>
                    </motion.div>

                    {/* Solution State */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="card"
                        style={{ backgroundColor: '#fff', padding: '40px', borderTop: '4px solid var(--brand-accent)', boxShadow: 'var(--shadow-xl)' }}
                    >
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '24px', color: 'var(--brand-accent)', fontWeight: '600' }}>CallAxis Infrastructure</h3>
                        <ul style={{ listStyle: 'none' }}>
                            {[
                                "100% answer rate (Instant Pickup)",
                                "0-second hold time",
                                "Instant qualification & booking",
                                "24/7 Operation at a fraction of cost"
                            ].map((item, i) => (
                                <li key={i} style={{ padding: '12px 0', borderBottom: i < 3 ? '1px solid #F1F5F9' : 'none', display: 'flex', alignItems: 'center', gap: '12px', fontWeight: '500', color: 'var(--brand-primary)' }}>
                                    <CheckCircle size={20} color="var(--brand-accent)" /> {item}
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Proof;
