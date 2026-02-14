import React from 'react';
import Button from './Button';

const Footer = () => {
    return (
        <footer id="cta" className="section" style={{ backgroundColor: '#0F172A', color: '#fff', textAlign: 'center', padding: '100px 20px' }}>
            <div className="container" style={{ maxWidth: '600px' }}>
                <h2 style={{ fontSize: '2.5rem', marginBottom: '24px', color: '#fff' }}>Is your phone ringing right now?</h2>
                <p style={{ fontSize: '1.125rem', color: '#94A3B8', marginBottom: '40px' }}>
                    Let's review your current call handling and identify where you're losing revenue.
                    No pressure. Just a systems analysis.
                </p>
                <Button className="bg-white text-slate-900 hover:bg-slate-100" style={{ backgroundColor: '#fff', color: '#0F172A', fontSize: '1.125rem', padding: '16px 32px' }}>
                    Book a System Review
                </Button>
                <p style={{ marginTop: '60px', color: '#475569', fontSize: '0.875rem' }}>
                    © {new Date().getFullYear()} CallAxis Systems. All rights reserved.
                </p>
            </div>
        </footer>
    );
};

export default Footer;
