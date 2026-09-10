import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PhoneCall, Linkedin, ArrowUpRight, Copy, Check, MessageCircle, Download, FileText } from 'lucide-react';

const Contact = () => {
    const [copied, setCopied] = useState(false);

    const handleCopyPhone = () => {
        navigator.clipboard.writeText('+919442011620');
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
    };

    const contactMethods = [
        {
            id: 'call',
            title: 'Direct Call',
            value: '+91 94420 11620',
            subtitle: 'Direct line for HR, recruiters & hiring managers',
            href: 'tel:+919442011620',
            actionText: 'Call Now',
            icon: PhoneCall,
            accentColor: '#cc1100',
            badge: 'Recruiter Line',
            canCopy: true,
        },
        {
            id: 'whatsapp',
            title: 'WhatsApp',
            value: '+91 94420 11620',
            subtitle: 'Quick messaging for interview scheduling & discussions',
            href: 'https://wa.me/919442011620',
            actionText: 'Chat on WhatsApp',
            icon: MessageCircle,
            accentColor: '#15803d',
            badge: 'Fast Response',
            canCopy: true,
        },
        {
            id: 'linkedin',
            title: 'LinkedIn',
            value: 'Modha Vignesh K',
            subtitle: 'View full experience at VDart & Rategle, recommendations & resume',
            href: 'https://www.linkedin.com/in/modha-vignesh-k-6a3631333/',
            actionText: 'Connect on LinkedIn',
            icon: Linkedin,
            accentColor: '#0A66C2',
            badge: 'Full Work History',
        },
    ];

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <section
            id="contact"
            style={{
                position: 'relative',
                width: '100%',
                background: 'transparent',
                color: '#111111',
                padding: 'clamp(40px, 6vw, 80px) 0 40px 0',
                overflow: 'hidden',
            }}
        >
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@300;400;500;600;700;800;900&display=swap');

                .contact-card {
                    transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.35s ease, border-color 0.35s ease;
                }
                .contact-card:hover {
                    transform: translateY(-6px);
                    box-shadow: 0 20px 40px -10px rgba(0, 0, 0, 0.1) !important;
                }
                .action-btn {
                    transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
                }
                .action-btn:hover {
                    transform: translateY(-2px);
                    filter: brightness(1.1);
                }
                .resume-btn {
                    transition: all 0.35s cubic-bezier(0.16, 1, 0.3, 1);
                }
                .resume-btn:hover {
                    transform: translateY(-3px);
                    box-shadow: 0 12px 30px rgba(204, 17, 0, 0.3) !important;
                    background: #b30f00 !important;
                }
                .copy-btn {
                    transition: all 0.25s ease;
                }
                .copy-btn:hover {
                    background: rgba(0, 0, 0, 0.08) !important;
                    color: #000000 !important;
                }
            `}</style>

            {/* Grain texture */}
            <div
                style={{
                    position: 'absolute',
                    inset: 0,
                    zIndex: 0,
                    pointerEvents: 'none',
                    opacity: 0.45,
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.18'/%3E%3C/svg%3E")`,
                }}
            />

            {/* Subtle atmospheric ambient glow */}
            <div
                style={{
                    position: 'absolute',
                    top: '10%',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: 'min(90vw, 800px)',
                    height: '400px',
                    background: 'radial-gradient(circle, rgba(204, 17, 0, 0.06) 0%, transparent 70%)',
                    pointerEvents: 'none',
                    filter: 'blur(80px)',
                    zIndex: 0,
                }}
            />

            <div
                style={{
                    maxWidth: '1200px',
                    margin: '0 auto',
                    padding: '0 clamp(20px, 5vw, 40px)',
                    position: 'relative',
                    zIndex: 1,
                }}
            >
                {/* ── Toast Notification ── */}
                <AnimatePresence>
                    {copied && (
                        <motion.div
                            initial={{ opacity: 0, y: -20, scale: 0.9 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -20, scale: 0.9 }}
                            style={{
                                position: 'fixed',
                                top: '24px',
                                right: '24px',
                                zIndex: 9999,
                                background: '#111111',
                                border: '1px solid rgba(255, 255, 255, 0.2)',
                                color: '#ffffff',
                                padding: '12px 20px',
                                borderRadius: '12px',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '10px',
                                boxShadow: '0 12px 30px rgba(0, 0, 0, 0.25)',
                                fontFamily: "'Inter', sans-serif",
                                fontSize: '0.88rem',
                                fontWeight: 600,
                            }}
                        >
                            <Check size={18} color="#25D366" />
                            <span>Phone number copied to clipboard!</span>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* ── Section Header ── */}
                <div style={{ textAlign: 'center', marginBottom: 'clamp(40px, 7vw, 70px)' }}>
                    <motion.div
                        initial={{ opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '8px',
                            padding: '6px 16px',
                            borderRadius: '100px',
                            background: 'rgba(21, 128, 61, 0.08)',
                            border: '1px solid rgba(21, 128, 61, 0.2)',
                            color: '#15803d',
                            fontFamily: "'Inter', sans-serif",
                            fontSize: '0.75rem',
                            fontWeight: 500,
                            letterSpacing: '0.06em',
                            textTransform: 'uppercase',
                            marginBottom: '16px',
                        }}
                    >
                        <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#15803d', boxShadow: '0 0 10px #15803d' }} />
                        <span>Open to Opportunities • Full-time & Projects</span>
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 24 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                        style={{
                            fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
                            fontWeight: 600,
                            fontSize: 'clamp(2.4rem, 5.2vw, 4.2rem)',
                            lineHeight: 1.1,
                            color: '#111111',
                            margin: '0 0 16px 0',
                            letterSpacing: '-0.02em',
                        }}
                    >
                        Let’s Discuss <span style={{ color: '#cc1100' }}>Opportunities</span>
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2, duration: 0.8 }}
                        style={{
                            fontFamily: "'Inter', sans-serif",
                            fontSize: 'clamp(0.95rem, 1.25vw, 1.05rem)',
                            color: '#555558',
                            maxWidth: '600px',
                            margin: '0 auto 24px auto',
                            lineHeight: 1.6,
                        }}
                    >
                        I am actively seeking full-time Video Editor & Motion Graphics roles. Whether you represent a creative agency, tech firm, or brand, let’s connect!
                    </motion.p>

                    {/* Resume Download Action Button */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3, duration: 0.6 }}
                        style={{ display: 'inline-block' }}
                    >
                        <a
                            href="/K MODHA VIGNESH RESUME.pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                            download="K_MODHA_VIGNESH_RESUME.pdf"
                            className="resume-btn"
                            style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '12px',
                                padding: '16px 32px',
                                borderRadius: '100px',
                                background: '#cc1100',
                                color: '#ffffff',
                                fontFamily: "'Inter', sans-serif",
                                fontSize: '0.95rem',
                                fontWeight: 600,
                                textDecoration: 'none',
                                boxShadow: '0 8px 25px rgba(204, 17, 0, 0.25)',
                                letterSpacing: '0.01em',
                            }}
                        >
                            <FileText size={20} />
                            <span>Download Full Resume (PDF)</span>
                            <Download size={18} />
                        </a>
                    </motion.div>
                </div>

                {/* ── Contact Cards Grid (Apple Frosted Style) ── */}
                <div
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                        gap: 'clamp(20px, 3vw, 28px)',
                        marginBottom: 'clamp(50px, 8vw, 90px)',
                    }}
                >
                    {contactMethods.map((method, index) => {
                        const IconComponent = method.icon;
                        return (
                            <motion.div
                                key={method.id}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                                className="contact-card"
                                style={{
                                    background: 'rgba(255, 255, 255, 0.88)',
                                    borderRadius: '24px',
                                    border: '1px solid rgba(0, 0, 0, 0.08)',
                                    padding: 'clamp(24px, 3vw, 32px)',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    justifyContent: 'space-between',
                                    position: 'relative',
                                    backdropFilter: 'blur(16px)',
                                    WebkitBackdropFilter: 'blur(16px)',
                                    boxShadow: '0 14px 34px -8px rgba(0, 0, 0, 0.06), inset 0 1px 0 rgba(255, 255, 255, 1)',
                                }}
                            >
                                <div>
                                    <div
                                        style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'space-between',
                                            marginBottom: '24px',
                                        }}
                                    >
                                        <div
                                            style={{
                                                width: '54px',
                                                height: '54px',
                                                borderRadius: '16px',
                                                background: 'rgba(0, 0, 0, 0.04)',
                                                border: `1px solid rgba(0, 0, 0, 0.08)`,
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                            }}
                                        >
                                            <IconComponent size={26} color={method.accentColor} />
                                        </div>

                                        <span
                                            style={{
                                                fontFamily: "'Inter', sans-serif",
                                                fontSize: '0.72rem',
                                                fontWeight: 600,
                                                letterSpacing: '0.05em',
                                                padding: '4px 10px',
                                                borderRadius: '100px',
                                                background: 'rgba(0, 0, 0, 0.04)',
                                                border: '1px solid rgba(0, 0, 0, 0.08)',
                                                color: '#555558',
                                            }}
                                        >
                                            {method.badge}
                                        </span>
                                    </div>

                                    <h3
                                        style={{
                                            fontFamily: "'Inter', sans-serif",
                                            fontSize: '0.82rem',
                                            fontWeight: 600,
                                            textTransform: 'uppercase',
                                            letterSpacing: '0.1em',
                                            color: '#88888c',
                                            margin: '0 0 6px 0',
                                        }}
                                    >
                                        {method.title}
                                    </h3>

                                    <div
                                        style={{
                                            fontFamily: "'Inter', sans-serif",
                                            fontSize: 'clamp(1.1rem, 1.7vw, 1.3rem)',
                                            fontWeight: 600,
                                            color: '#111111',
                                            letterSpacing: '-0.015em',
                                            marginBottom: '8px',
                                            wordBreak: 'break-word',
                                        }}
                                    >
                                        {method.value}
                                    </div>

                                    <p
                                        style={{
                                            fontFamily: "'Inter', sans-serif",
                                            fontSize: '0.84rem',
                                            color: '#555558',
                                            lineHeight: 1.5,
                                            margin: '0 0 24px 0',
                                        }}
                                    >
                                        {method.subtitle}
                                    </p>
                                </div>

                                <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                                    <a
                                        href={method.href}
                                        target={method.href.startsWith('http') ? '_blank' : undefined}
                                        rel={method.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                                        className="action-btn"
                                        style={{
                                            flex: 1,
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            gap: '8px',
                                            padding: '12px 18px',
                                            borderRadius: '14px',
                                            background: '#111111',
                                            color: '#ffffff',
                                            fontFamily: "'Inter', sans-serif",
                                            fontSize: '0.88rem',
                                            fontWeight: 600,
                                            textDecoration: 'none',
                                            boxShadow: '0 4px 14px rgba(0, 0, 0, 0.15)',
                                        }}
                                    >
                                        <span>{method.actionText}</span>
                                        <ArrowUpRight size={16} />
                                    </a>

                                    {method.canCopy && (
                                        <button
                                            onClick={handleCopyPhone}
                                            className="copy-btn"
                                            title="Copy phone number"
                                            style={{
                                                padding: '12px',
                                                borderRadius: '14px',
                                                background: 'rgba(0, 0, 0, 0.05)',
                                                border: '1px solid rgba(0, 0, 0, 0.08)',
                                                color: '#111111',
                                                cursor: 'pointer',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                            }}
                                        >
                                            {copied ? <Check size={18} color="#15803d" /> : <Copy size={18} />}
                                        </button>
                                    )}
                                </div>
                            </motion.div>
                        );
                    })}
                </div>



                {/* ── Footer Section ── */}
                <div
                    style={{
                        borderTop: '1px solid rgba(0, 0, 0, 0.08)',
                        paddingTop: '32px',
                        display: 'flex',
                        flexDirection: 'row',
                        flexWrap: 'wrap',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '20px',
                    }}
                >
                    <div>
                        <div
                            style={{
                                fontFamily: "'Bebas Neue', sans-serif",
                                fontSize: '1.6rem',
                                letterSpacing: '0.05em',
                                color: '#111111',
                            }}
                        >
                            MODHA VIGNESH K
                        </div>
                        <div
                            style={{
                                fontFamily: "'Inter', sans-serif",
                                fontSize: '0.78rem',
                                color: '#66666a',
                                marginTop: '4px',
                            }}
                        >
                            Video Editor & Motion Graphic Designer • Open to Work
                        </div>
                    </div>

                    <div
                        style={{
                            fontFamily: "'Inter', sans-serif",
                            fontSize: '0.8rem',
                            color: '#88888c',
                        }}
                    >
                        © {new Date().getFullYear()} Modha Vignesh K. All rights reserved.
                    </div>

                    <button
                        onClick={scrollToTop}
                        style={{
                            background: 'rgba(0, 0, 0, 0.05)',
                            border: '1px solid rgba(0, 0, 0, 0.08)',
                            borderRadius: '100px',
                            padding: '8px 18px',
                            color: '#333336',
                            fontFamily: "'Inter', sans-serif",
                            fontSize: '0.78rem',
                            fontWeight: 600,
                            cursor: 'pointer',
                            transition: 'all 0.3s ease',
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.background = 'rgba(0, 0, 0, 0.09)';
                            e.currentTarget.style.color = '#000000';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.background = 'rgba(0, 0, 0, 0.05)';
                            e.currentTarget.style.color = '#333336';
                        }}
                    >
                        Back to Top ↑
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Contact;
