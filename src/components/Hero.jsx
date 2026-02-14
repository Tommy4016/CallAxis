import React from 'react';
import { motion } from 'framer-motion';
import Button from './Button';
import { ArrowRight, Activity, ShieldCheck, Zap } from 'lucide-react';

const Hero = () => {
    const scrollToCTA = () => {
        const element = document.getElementById('cta');
        if (element) element.scrollIntoView({ behavior: 'smooth' });
    };

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
                delayChildren: 0.2
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
        }
    };

    return (
        <section className="section bg-hero-glow" style={{ padding: '160px 0 100px', overflow: 'hidden' }}>
            <div className="container" style={{ position: 'relative', zIndex: 10 }}>
                <div className="grid md:grid-cols-2 gap-16 items-center">

                    {/* Left Content */}
                    <motion.div
                        initial="hidden"
                        animate="visible"
                        variants={containerVariants}
                        style={{ maxWidth: '600px' }}
                    >
                        <motion.div variants={itemVariants} className="badge">
                            Inbound Automation Infrastructure
                        </motion.div>

                        <motion.h1 variants={itemVariants} style={{
                            fontSize: 'var(--heading-xl)',
                            fontWeight: '700',
                            lineHeight: '1.1',
                            marginBottom: '24px',
                            color: 'var(--text-primary)',
                            letterSpacing: '-0.03em'
                        }}>
                            Eliminate Revenue Leakage from <span style={{ color: 'var(--brand-primary)', textShadow: '0 0 20px rgba(59, 130, 246, 0.4)' }}>Missed Calls.</span>
                        </motion.h1>

                        <motion.p variants={itemVariants} style={{
                            fontSize: '1.25rem',
                            color: 'var(--text-secondary)',
                            marginBottom: '40px',
                            lineHeight: '1.6'
                        }}>
                            Deploy a closed-loop inbound system that captures, qualifies, and books leads 24/7 without human latency.
                        </motion.p>

                        <motion.div variants={itemVariants} style={{ display: 'flex', flexDirection: 'column', gap: '20px', alignItems: 'flex-start' }}>
                            <Button onClick={scrollToCTA} style={{ padding: '16px 32px', fontSize: '1.125rem' }}>
                                Book a System Review <ArrowRight size={20} style={{ marginLeft: '8px' }} />
                            </Button>
                            <div style={{ display: 'flex', gap: '24px', paddingTop: '16px', borderTop: '1px solid rgba(148, 163, 184, 0.1)' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.875rem', color: 'var(--text-tertiary)' }}>
                                    <ShieldCheck size={16} /> Enterprise Grade
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.875rem', color: 'var(--text-tertiary)' }}>
                                    <Activity size={16} /> 99.9% Uptime
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.875rem', color: 'var(--text-tertiary)' }}>
                                    <Zap size={16} /> < 100ms Response
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>

                    {/* Right Visual - Technical Schematic */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
                        style={{ position: 'relative', height: '450px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}
                    >
                        {/* Schematic Container */}
                        <div style={{
                            position: 'relative',
                            width: '100%',
                            height: '100%',
                            background: 'rgba(30, 41, 59, 0.4)',
                            borderRadius: '16px',
                            border: '1px solid var(--border-light)',
                            backdropFilter: 'blur(8px)',
                            overflow: 'hidden',
                            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
                        }}>
                            {/* Grid Lines */}
                            <div className="bg-grid" style={{ position: 'absolute', inset: 0, opacity: 0.4 }}></div>

                            {/* SVG Schematic */}
                            <svg width="100%" height="100%" viewBox="0 0 500 400" style={{ position: 'relative', zIndex: 2 }}>
                                {/* Nodes */}
                                <g transform="translate(100, 200)">
                                    <circle r="30" fill="#1E293B" stroke="var(--brand-primary)" strokeWidth="2" />
                                    <Activity size={24} color="var(--brand-primary)" x="-12" y="-12" />
                                </g>
                                <g transform="translate(250, 200)">
                                    <circle r="40" fill="#1E293B" stroke="var(--brand-accent)" strokeWidth="2" />
                                    <Zap size={24} color="var(--brand-accent)" x="-12" y="-12" />
                                </g>
                                <g transform="translate(400, 200)">
                                    <circle r="30" fill="#1E293B" stroke="var(--brand-success)" strokeWidth="2" />
                                    <ShieldCheck size={24} color="var(--brand-success)" x="-12" y="-12" />
                                </g>

                                {/* Connections */}
                                <motion.path
                                    d="M 130 200 L 210 200"
                                    fill="none"
                                    stroke="var(--brand-primary)"
                                    strokeWidth="2"
                                    strokeDasharray="4 4"
                                    initial={{ strokeDashoffset: 20 }}
                                    animate={{ strokeDashoffset: 0 }}
                                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                                />
                                <motion.path
                                    d="M 290 200 L 370 200"
                                    fill="none"
                                    stroke="var(--brand-accent)"
                                    strokeWidth="2"
                                    strokeDasharray="4 4"
                                    initial={{ strokeDashoffset: 20 }}
                                    animate={{ strokeDashoffset: 0 }}
                                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                                />

                                {/* Signal Pulse */}
                                <circle cx="100" cy="200" r="30" fill="none" stroke="var(--brand-primary)" strokeWidth="1" opacity="0.5">
                                    <animate attributeName="r" from="30" to="60" dur="2s" repeatCount="indefinite" />
                                    <animate attributeName="opacity" from="0.5" to="0" dur="2s" repeatCount="indefinite" />
                                </circle>
                            </svg>

                            {/* Data Floating Elements */}
                            <div style={{ position: 'absolute', top: '20px', right: '20px', fontSize: '0.7rem', color: 'var(--brand-success)', fontFamily: 'monospace' }}>
                                ● SYSTEM ONLINE
                            </div>
                            <div style={{ position: 'absolute', bottom: '20px', left: '20px', fontSize: '0.7rem', color: 'var(--text-tertiary)', fontFamily: 'monospace' }}>
                                ID: 8492-AXIS-NET
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Background Decorative Gradient */}
            <div style={{
                position: 'absolute',
                top: '-20%',
                right: '-10%',
                width: '600px',
                height: '600px',
                background: 'radial-gradient(circle, rgba(59, 130, 246, 0.08) 0%, transparent 70%)',
                zIndex: 0,
                pointerEvents: 'none'
            }} />
        </section>
    );
};

export default Hero;
