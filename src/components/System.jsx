import React from 'react';
import { motion } from 'framer-motion';
import { PhoneIncoming, Bot, Filter, CalendarCheck, Check } from 'lucide-react';

const SystemNode = ({ icon: Icon, title, desc, delay, step }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.5, delay }}
        className="card"
        style={{
            textAlign: 'center',
            position: 'relative',
            zIndex: 2,
            padding: '32px 24px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '16px',
            height: '100%'
        }}
    >
        <div style={{
            position: 'absolute',
            top: '-12px',
            background: 'var(--brand-primary)',
            color: 'white',
            fontSize: '0.75rem',
            fontWeight: 'bold',
            padding: '2px 8px',
            borderRadius: '12px',
            border: '2px solid var(--bg-primary)'
        }}>
            0{step}
        </div>

        <div style={{
            width: '64px',
            height: '64px',
            borderRadius: '16px',
            backgroundColor: 'rgba(51, 65, 85, 0.5)',
            border: '1px solid var(--border-light)',
            color: 'var(--brand-accent)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '8px',
            boxShadow: 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.1)'
        }}>
            <Icon size={32} strokeWidth={1.5} />
        </div>
        <div>
            <h4 style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '8px', color: 'var(--text-primary)' }}>{title}</h4>
            <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: '1.5' }}>{desc}</p>
        </div>
    </motion.div>
);

const Connector = () => (
    <div className="hidden md:block" style={{
        position: 'absolute',
        top: '25%', // Aligns with icon center roughly
        left: '0',
        right: '0',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 0
    }}>
        <svg width="100%" height="100%" style={{ position: 'absolute', top: 0, left: 0 }}>
            {/* Base Path */}
            <line x1="12%" y1="100" x2="88%" y2="100" stroke="var(--border-light)" strokeWidth="2" strokeDasharray="8 8" />

            {/* Animated Path */}
            <motion.path
                d="M 150 100 L 1050 100" // Approximate coords, works responsively via percentage logic usually preferable but SVG coords depend on viewBox. Using simpler CSS keyframes for line might be safer or keeping it subtle.
                stroke="var(--brand-accent)"
                strokeWidth="2"
                strokeDasharray="4 4"
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, ease: "easeInOut", delay: 0.5 }}
                style={{ display: 'none' }} // Placeholder for complex logic, simplified below
            />
        </svg>
    </div>
);

const System = () => {
    return (
        <section className="section bg-grid" style={{ backgroundColor: 'var(--bg-secondary)' }}>
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: '80px', maxWidth: '700px', margin: '0 auto 80px' }}>
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="badge"
                    >
                        Operational Logic
                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        style={{ fontSize: 'var(--heading-lg)', marginBottom: '24px' }}
                    >
                        Architecture of <span className="text-accent">Automation</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        style={{ fontSize: '1.25rem', color: 'var(--text-secondary)' }}
                    >
                        A closed-loop inbound infrastructure that eliminates leakage.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative items-start">
                    {/* Animated Connector Line for Desktop */}
                    <div className="hidden md:block" style={{
                        position: 'absolute',
                        top: '64px', // Aligns with the center of the icons (32px padding + 32px half icon box)
                        left: '10%',
                        right: '10%',
                        height: '2px',
                        background: 'linear-gradient(to right, var(--border-light) 50%, transparent 0%)',
                        backgroundSize: '16px 2px',
                        zIndex: 0
                    }}>
                        <motion.div
                            initial={{ width: '0%' }}
                            whileInView={{ width: '100%' }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.5, ease: "linear", delay: 0.5 }}
                            style={{
                                height: '100%',
                                background: 'linear-gradient(90deg, transparent, var(--brand-accent), transparent)',
                                opacity: 0.6
                            }}
                        />
                    </div>

                    <SystemNode
                        step={1}
                        icon={PhoneIncoming}
                        title="Inbound Signal"
                        desc="Instant pickup. Zero hold time. 100% capture rate."
                        delay={0.1}
                    />

                    <SystemNode
                        step={2}
                        icon={Bot}
                        title="Neural Processing"
                        desc="Contextual understanding of intent, emotion, and urgency."
                        delay={0.3}
                    />

                    <SystemNode
                        step={3}
                        icon={Filter}
                        title="Intelligent Filter"
                        desc="Discards spam. Qualifies high-value leads. Routes priority."
                        delay={0.5}
                    />

                    <SystemNode
                        step={4}
                        icon={CalendarCheck}
                        title="Booking Sync"
                        desc="Direct calendar write-back. Deposit collection. Confirmation."
                        delay={0.7}
                    />
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.9 }}
                    style={{ textAlign: 'center', marginTop: '80px' }}
                >
                    <div style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '12px',
                        padding: '12px 24px',
                        backgroundColor: 'rgba(16, 185, 129, 0.1)',
                        border: '1px solid rgba(16, 185, 129, 0.2)',
                        borderRadius: 'var(--radius-full)',
                        color: 'var(--brand-success)',
                        fontSize: '0.9rem',
                        fontWeight: '500',
                    }}>
                        <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--brand-success)', boxShadow: '0 0 10px var(--brand-success)' }} />
                        Native Integrations: Salesforce, HubSpot, Clio, Jane, RingCentral
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default System;
