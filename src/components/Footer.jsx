import React from 'react';
import { motion } from 'framer-motion';
import Button from './Button';
import { ArrowUpRight } from 'lucide-react';

const Footer = () => {
    return (
        <footer id="cta" className="section" style={{ backgroundColor: 'var(--bg-primary)', paddingBottom: '40px', borderTop: '1px solid var(--border-light)' }}>
            <div className="container">
                <div style={{
                    borderRadius: '24px',
                    background: 'linear-gradient(145deg, var(--bg-secondary), var(--bg-card))',
                    padding: '80px 40px',
                    textAlign: 'center',
                    border: '1px solid var(--border-light)',
                    position: 'relative',
                    overflow: 'hidden'
                }}>
                    {/* Background Glow */}
                    <div style={{
                        position: 'absolute',
                        top: '0',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        width: '60%',
                        height: '100%',
                        background: 'radial-gradient(ellipse at top, rgba(59, 130, 246, 0.15), transparent 70%)',
                        pointerEvents: 'none'
                    }} />

                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        style={{ fontSize: 'var(--heading-lg)', marginBottom: '24px', position: 'relative', zIndex: 1 }}
                    >
                        Ready to Install Your <span className="text-accent">Infrastructure?</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', marginBottom: '40px', maxWidth: '600px', margin: '0 auto 40px', position: 'relative', zIndex: 1 }}
                    >
                        Book a technical review to see exactly how CallAxis integrates with your current stack.
                    </motion.p>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        style={{ position: 'relative', zIndex: 1 }}
                    >
                        <Button variant="primary" style={{ padding: '16px 40px', fontSize: '1.125rem' }}>
                            Book System Review <ArrowUpRight size={20} style={{ marginLeft: '8px' }} />
                        </Button>
                    </motion.div>
                </div>

                <div style={{ marginTop: '60px', borderTop: '1px solid var(--border-light)', paddingTop: '40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px', color: 'var(--text-tertiary)', fontSize: '0.875rem' }}>
                    <div>
                        &copy; {new Date().getFullYear()} CallAxis. All Systems Operational.
                    </div>
                    <div style={{ display: 'flex', gap: '24px' }}>
                        <a href="#">System Status</a>
                        <a href="#">Security</a>
                        <a href="#">Privacy</a>
                        <a href="#">Terms</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
