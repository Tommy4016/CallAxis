import React from 'react';
import { motion } from 'framer-motion';
import { PhoneIncoming, Bot, Filter, CalendarCheck, Check } from 'lucide-react';

const SystemNode = ({ icon: Icon, title, desc, delay }) => (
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
            height: '100%',
            backgroundColor: 'white'
        }}
    >
        <div style={{
            width: '48px',
            height: '48px',
            borderRadius: '12px',
            backgroundColor: 'var(--bg-accent-light)',
            color: 'var(--brand-accent)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '8px'
        }}>
            <Icon size={24} />
        </div>
        <div>
            <h4 style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '8px', color: 'var(--brand-primary)' }}>{title}</h4>
            <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: '1.5' }}>{desc}</p>
        </div>
    </motion.div>
);

const Connector = ({ delay }) => (
    <motion.div
        initial={{ opacity: 0, scaleX: 0 }}
        whileInView={{ opacity: 1, scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay, ease: "circOut" }}
        style={{
            height: '2px',
            flex: 1,
            minWidth: '40px',
            background: 'var(--border-medium)',
            position: 'relative',
            top: '-20px',
            transformOrigin: 'left'
        }}
        className="hidden md:block" // Hidden on mobile
    />
);

const System = () => {
    return (
        <section className="section" style={{ backgroundColor: 'var(--bg-secondary)' }}>
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: '80px', maxWidth: '700px', margin: '0 auto 80px' }}>
                    <div className="badge">Operational Logic</div>
                    <h2 style={{ fontSize: 'var(--heading-lg)', marginBottom: '24px', color: 'var(--brand-primary)' }}>The CallAxis Architecture</h2>
                    <p style={{ fontSize: '1.125rem', color: 'var(--text-secondary)' }}>
                        A closed-loop inbound infrastructure that eliminates leakage.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative items-center">
                    {/* Connecting Line Implementation for Desktop */}
                    <div className="hidden md:block" style={{
                        position: 'absolute',
                        top: '50%',
                        left: '0',
                        right: '0',
                        height: '2px',
                        background: 'var(--border-light)', // Base line
                        zIndex: 0,
                        transform: 'translateY(-20px)'
                    }} />

                    <SystemNode
                        icon={PhoneIncoming}
                        title="Inbound Call"
                        desc="Instant pickup. Zero hold time. 100% capture rate."
                        delay={0.1}
                    />

                    <SystemNode
                        icon={Bot}
                        title="AI Receptionist"
                        desc="Natural conversation that contextually understands intent."
                        delay={0.3}
                    />

                    <SystemNode
                        icon={Filter}
                        title="Intelligent Qualify"
                        desc="Filters spam and qualifies leads based on custom criteria."
                        delay={0.5}
                    />

                    <SystemNode
                        icon={CalendarCheck}
                        title="Auto-Booking"
                        desc="Direct calendar sync, deposits, and confirmation."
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
                        padding: '16px 32px',
                        backgroundColor: '#fff',
                        border: '1px solid var(--border-light)',
                        borderRadius: 'var(--radius-full)',
                        color: 'var(--text-secondary)',
                        fontSize: '0.9rem',
                        fontWeight: '500',
                        boxShadow: 'var(--shadow-sm)'
                    }}>
                        <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10B981' }} />
                        Native Integrations: Salesforce, HubSpot, Clio, Jane, RingCentral
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default System;
