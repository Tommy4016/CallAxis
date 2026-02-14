import React from 'react';
import { motion } from 'framer-motion';
import Button from './Button';
import { ArrowUpRight } from 'lucide-react';

const Footer = () => {
    return (
        <footer id="cta" className="section" style={{ backgroundColor: 'var(--brand-primary)', color: '#fff', padding: '120px 0' }}>
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="container"
                style={{ maxWidth: '700px', textAlign: 'center' }}
            >
                <h2 style={{ fontSize: 'var(--heading-lg)', marginBottom: '24px', color: '#fff', fontWeight: '700' }}>
                    Is your phone ringing right now?
                </h2>
                <p style={{ fontSize: '1.25rem', color: '#94A3B8', marginBottom: '48px', lineHeight: '1.6' }}>
                    Let's review your current call handling infrastructure and identify exactly where you're losing revenue.
                    No pressure. Just a systems analysis.
                </p>

                <Button
                    variant="secondary"
                    className="btn-secondary"
                    style={{
                        backgroundColor: '#fff',
                        color: 'var(--brand-primary)',
                        borderColor: 'transparent',
                        fontSize: '1.125rem',
                        padding: '16px 32px'
                    }}
                >
                    Book a System Review <ArrowUpRight size={20} style={{ marginLeft: '8px' }} />
                </Button>

                <div style={{ marginTop: '80px', paddingTop: '40px', borderTop: '1px solid #1E293B', color: '#64748B', fontSize: '0.875rem' }}>
                    © {new Date().getFullYear()} CallAxis Systems. All rights reserved.
                </div>
            </motion.div>
        </footer>
    );
};

export default Footer;
