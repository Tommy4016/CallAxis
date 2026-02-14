import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, XCircle } from 'lucide-react';

const ComparisonColumn = ({ title, items, isPositive, delay }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay }}
        className="card"
        style={{
            borderColor: isPositive ? 'var(--brand-accent)' : 'var(--border-light)',
            backgroundColor: isPositive ? 'rgba(37, 99, 235, 0.03)' : 'var(--bg-card)',
            position: 'relative',
            overflow: 'hidden'
        }}
    >
        {isPositive && (
            <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: '4px',
                background: 'var(--brand-accent)'
            }} />
        )}

        <h3 style={{
            fontSize: '1.5rem',
            fontWeight: '700',
            marginBottom: '32px',
            color: isPositive ? 'var(--text-primary)' : 'var(--text-secondary)',
            display: 'flex',
            alignItems: 'center',
            gap: '12px'
        }}>
            {title}
        </h3>

        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {items.map((item, i) => (
                <li key={i} style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                    {isPositive ? (
                        <CheckCircle2 size={24} color="var(--brand-accent)" style={{ flexShrink: 0 }} />
                    ) : (
                        <XCircle size={24} color="var(--text-tertiary)" style={{ flexShrink: 0 }} />
                    )}
                    <div>
                        <span style={{
                            display: 'block',
                            fontWeight: '600',
                            color: isPositive ? 'var(--text-primary)' : 'var(--text-secondary)',
                            marginBottom: '4px'
                        }}>
                            {item.title}
                        </span>
                        <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                            {item.desc}
                        </span>
                    </div>
                </li>
            ))}
        </ul>
    </motion.div>
);

const Proof = () => {
    return (
        <section className="section" style={{ backgroundColor: 'var(--bg-secondary)' }}>
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: '80px' }}>
                    <h2 style={{ fontSize: 'var(--heading-lg)', marginBottom: '24px' }}>System vs. <span style={{ color: 'var(--text-tertiary)' }}>Manual</span></h2>
                    <p style={{ fontSize: '1.125rem', color: 'var(--text-secondary)' }}>The operational difference between hiring staff and installing infrastructure.</p>
                </div>

                <div className="grid md:grid-cols-2 gap-8 items-stretch">
                    <ComparisonColumn
                        title="Manual Reception"
                        isPositive={false}
                        delay={0.1}
                        items={[
                            { title: "Limited Availability", desc: "Humans operate 8 hours/day, 5 days/week. Calls are missed during breaks and weekends." },
                            { title: "Linear Concurrency", desc: "One receptionist can only handle one call at a time. The second caller gets a busy signal." },
                            { title: "Variable Performance", desc: "Mood, fatigue, and lack of training lead to inconsistent brand representation." }
                        ]}
                    />
                    <ComparisonColumn
                        title="CallAxis Infrastructure"
                        isPositive={true}
                        delay={0.3}
                        items={[
                            { title: "Active 24/7/365", desc: "Zero downtime. Every call is answered instantly, day or night, holidays included." },
                            { title: "Infinite Scalability", desc: "Handle 10 or 10,000 concurrent calls simultaneously without adding headcount." },
                            { title: "Perfect Adherence", desc: "The AI follows your exact script and qualification logic every single time." }
                        ]}
                    />
                </div>
            </div>
        </section>
    );
};

export default Proof;
