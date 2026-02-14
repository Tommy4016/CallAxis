import React from 'react';
import { motion } from 'framer-motion';
import Button from './Button';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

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
        <section className="hero-bg section" style={{ padding: '160px 0 100px', overflow: 'hidden' }}>
            <div className="container">
                <div className="grid md:grid-cols-2 gap-12 items-center">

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
                            color: 'var(--brand-primary)',
                            letterSpacing: '-0.03em'
                        }}>
                            Stop Losing Revenue to <span style={{ color: 'var(--brand-accent)' }}>Missed Calls.</span>
                        </motion.h1>

                        <motion.p variants={itemVariants} style={{
                            fontSize: '1.25rem',
                            color: 'var(--text-secondary)',
                            marginBottom: '40px',
                            lineHeight: '1.6'
                        }}>
                            The CallAxis System guarantees every lead is captured, qualified, and booked—24/7, without human error.
                        </motion.p>

                        <motion.div variants={itemVariants} style={{ display: 'flex', flexDirection: 'column', gap: '16px', alignItems: 'flex-start' }}>
                            <Button onClick={scrollToCTA} style={{ padding: '16px 32px', fontSize: '1.125rem' }}>
                                Book a System Review <ArrowRight size={20} style={{ marginLeft: '8px' }} />
                            </Button>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.875rem', color: 'var(--text-tertiary)' }}>
                                <CheckCircle2 size={16} /> Specialized for Clinics, Firms & Agencies
                            </div>
                        </motion.div>
                    </motion.div>

                    {/* Right Visual - Abstract flow animation */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
                        style={{ position: 'relative', height: '400px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}
                    >
                        {/* Abstract System Visual */}
                        <div style={{
                            position: 'relative',
                            width: '100%',
                            height: '100%',
                            background: 'white',
                            borderRadius: '24px',
                            border: '1px solid var(--border-light)',
                            boxShadow: 'var(--shadow-xl)',
                            overflow: 'hidden',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}>
                            <svg width="100%" height="100%" viewBox="0 0 400 300" style={{ opacity: 0.6 }}>
                                {/* Background Grid */}
                                <defs>
                                    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                                        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="var(--border-light)" strokeWidth="1" />
                                    </pattern>
                                </defs>
                                <rect width="100%" height="100%" fill="url(#grid)" />

                                {/* Animated Paths */}
                                <motion.path
                                    d="M 50 150 C 100 150, 100 50, 200 50 S 300 150, 350 150"
                                    fill="none"
                                    stroke="var(--brand-accent)"
                                    strokeWidth="3"
                                    initial={{ pathLength: 0, opacity: 0 }}
                                    animate={{ pathLength: 1, opacity: 1 }}
                                    transition={{ duration: 2, ease: "easeInOut", repeat: Infinity, repeatType: "reverse", repeatDelay: 1 }}
                                />
                                <motion.path
                                    d="M 50 150 C 100 150, 100 250, 200 250 S 300 150, 350 150"
                                    fill="none"
                                    stroke="var(--text-tertiary)"
                                    strokeWidth="3"
                                    strokeDasharray="5 5"
                                    initial={{ pathLength: 0, opacity: 0 }}
                                    animate={{ pathLength: 1, opacity: 0.5 }}
                                    transition={{ duration: 2.5, ease: "easeInOut", delay: 0.5, repeat: Infinity, repeatType: "reverse", repeatDelay: 1 }}
                                />

                                {/* Nodes */}
                                <circle cx="50" cy="150" r="8" fill="var(--brand-primary)" />
                                <circle cx="350" cy="150" r="8" fill="var(--brand-primary)" />
                                <circle cx="200" cy="50" r="6" fill="white" stroke="var(--brand-accent)" strokeWidth="2" />
                                <circle cx="200" cy="250" r="6" fill="white" stroke="var(--text-tertiary)" strokeWidth="2" />
                            </svg>

                            <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', background: 'rgba(255,255,255,0.9)', padding: '12px 24px', borderRadius: '12px', border: '1px solid var(--border-light)', boxShadow: 'var(--shadow-md)', backdropFilter: 'blur(4px)' }}>
                                <span style={{ fontWeight: '600', color: 'var(--brand-primary)' }}>System Active</span>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
