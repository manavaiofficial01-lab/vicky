import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PhoneCall, Linkedin, ArrowUpRight, Copy, Check, MessageCircle, Download, FileText, ArrowUp, Sparkles } from 'lucide-react';

const contactMethods = [
    {
        id: 'call',
        title: 'Direct Phone',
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
        subtitle: 'Instant messaging for quick chats & interviews',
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
        subtitle: 'View full experience at VDart & Rategle',
        href: 'https://www.linkedin.com/in/modha-vignesh-k-6a3631333/',
        actionText: 'Connect on LinkedIn',
        icon: Linkedin,
        accentColor: '#0A66C2',
        badge: 'Work Profile',
    },
];

const MobileContact = () => {
    const [copied, setCopied] = useState(false);

    const handleCopyPhone = () => {
        navigator.clipboard.writeText('+919442011620');
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
    };

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <section
            id="contact"
            style={{
                position: 'relative',
                width: '100%',
                padding: '48px 16px 40px 16px',
                background: '#ffffff',
                color: '#111111',
                overflow: 'hidden',
            }}
        >
            {/* Grain Texture */}
            <div
                style={{
                    position: 'absolute',
                    inset: 0,
                    zIndex: 0,
                    pointerEvents: 'none',
                    opacity: 0.35,
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.22'/%3E%3C/svg%3E")`,
                }}
            />

            {/* Toast Notification */}
            <AnimatePresence>
                {copied && (
                    <motion.div
                        initial={{ opacity: 0, y: -20, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -20, scale: 0.9 }}
                        style={{
                            position: 'fixed',
                            top: '20px',
                            left: '20px',
                            right: '20px',
                            zIndex: 100001,
                            background: '#111111',
                            border: '1px solid rgba(255, 255, 255, 0.2)',
                            color: '#ffffff',
                            padding: '12px 18px',
                            borderRadius: '16px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '10px',
                            boxShadow: '0 12px 30px rgba(0, 0, 0, 0.3)',
                            fontFamily: "'Inter', sans-serif",
                            fontSize: '0.86rem',
                            fontWeight: 600,
                        }}
                    >
                        <Check size={18} color="#22c55e" />
                        <span>Phone number copied to clipboard!</span>
                    </motion.div>
                )}
            </AnimatePresence>

            <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', gap: '32px' }}>
                {/* Header */}
                <div data-aos="fade-up">
                    <div
                        style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '6px',
                            padding: '4px 12px',
                            borderRadius: '100px',
                            background: 'rgba(21, 128, 61, 0.08)',
                            border: '1px solid rgba(21, 128, 61, 0.2)',
                            color: '#15803d',
                            fontFamily: "'Inter', sans-serif",
                            fontSize: '0.68rem',
                            fontWeight: 500,
                            letterSpacing: '0.06em',
                            textTransform: 'uppercase',
                            marginBottom: '12px',
                        }}
                    >
                        <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#15803d' }} />
                        <span>Open to Opportunities</span>
                    </div>

                    <h2
                        style={{
                            fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
                            fontWeight: 600,
                            fontSize: '1.9rem',
                            lineHeight: 1.15,
                            color: '#111111',
                            letterSpacing: '-0.02em',
                            margin: '0 0 12px 0',
                        }}
                    >
                        Let’s Discuss <span style={{ color: '#cc1100' }}>Opportunities</span>
                    </h2>

                    <p
                        style={{
                            fontFamily: "'Inter', sans-serif",
                            fontSize: '0.92rem',
                            color: '#555558',
                            lineHeight: 1.6,
                            margin: '0 0 20px 0',
                        }}
                    >
                        I am actively seeking full-time Video Editor & Motion Graphics roles. Let’s connect and create extraordinary visuals together!
                    </p>

                    {/* Prominent Resume Button */}
                    <a
                        href="/K MODHA VIGNESH RESUME.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        download="K_MODHA_VIGNESH_RESUME.pdf"
                        data-aos="fade-up"
                        data-aos-delay="60"
                        style={{
                            width: '100%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '10px',
                            padding: '16px 20px',
                            borderRadius: '16px',
                            background: '#cc1100',
                            color: '#ffffff',
                            fontFamily: "'Inter', sans-serif",
                            fontSize: '0.92rem',
                            fontWeight: 600,
                            textDecoration: 'none',
                            boxShadow: '0 8px 24px rgba(204, 17, 0, 0.25)',
                        }}
                    >
                        <FileText size={18} />
                        <span>Download Full Resume (PDF)</span>
                        <Download size={16} />
                    </a>
                </div>

                {/* Contact Cards */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                    {contactMethods.map((method, index) => {
                        const Icon = method.icon;
                        return (
                            <div
                                key={method.id}
                                data-aos="fade-up"
                                data-aos-delay={index * 80}
                                style={{
                                    background: 'rgba(255, 255, 255, 0.95)',
                                    borderRadius: '20px',
                                    border: '1px solid rgba(0, 0, 0, 0.08)',
                                    padding: '20px',
                                    boxShadow: '0 10px 24px -6px rgba(0, 0, 0, 0.05)',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '16px',
                                }}
                            >
                                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                        <div
                                            style={{
                                                width: '46px',
                                                height: '46px',
                                                borderRadius: '14px',
                                                background: 'rgba(0, 0, 0, 0.04)',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                            }}
                                        >
                                            <Icon size={22} color={method.accentColor} />
                                        </div>
                                        <div>
                                            <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '0.68rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', color: '#88888c' }}>
                                                {method.title}
                                            </span>
                                            <div style={{ fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: '1.05rem', color: '#111111', letterSpacing: '-0.01em' }}>
                                                {method.value}
                                            </div>
                                        </div>
                                    </div>

                                    <span
                                        style={{
                                            padding: '4px 8px',
                                            borderRadius: '100px',
                                            background: 'rgba(0, 0, 0, 0.04)',
                                            color: '#66666a',
                                            fontFamily: "'Inter', sans-serif",
                                            fontSize: '0.65rem',
                                            fontWeight: 600,
                                        }}
                                    >
                                        {method.badge}
                                    </span>
                                </div>

                                <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '0.82rem', color: '#66666a', margin: 0 }}>
                                    {method.subtitle}
                                </p>

                                <div style={{ display: 'flex', gap: '8px' }}>
                                    <a
                                        href={method.href}
                                        target={method.href.startsWith('http') ? '_blank' : undefined}
                                        rel={method.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                                        style={{
                                            flex: 1,
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            gap: '8px',
                                            padding: '12px',
                                            borderRadius: '12px',
                                            background: '#111111',
                                            color: '#ffffff',
                                            textDecoration: 'none',
                                            fontFamily: "'Inter', sans-serif",
                                            fontSize: '0.86rem',
                                            fontWeight: 500,
                                        }}
                                    >
                                        <span>{method.actionText}</span>
                                        <ArrowUpRight size={15} />
                                    </a>

                                    {method.canCopy && (
                                        <button
                                            onClick={handleCopyPhone}
                                            style={{
                                                padding: '12px 14px',
                                                borderRadius: '12px',
                                                background: '#f2f2f4',
                                                border: '1px solid rgba(0, 0, 0, 0.06)',
                                                color: '#111111',
                                                cursor: 'pointer',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                            }}
                                            aria-label="Copy phone"
                                        >
                                            {copied ? <Check size={16} color="#15803d" /> : <Copy size={16} />}
                                        </button>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Footer Section */}
                <div
                    data-aos="fade-up"
                    data-aos-delay="60"
                    style={{
                        marginTop: '16px',
                        paddingTop: '24px',
                        borderTop: '1px solid rgba(0, 0, 0, 0.08)',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '16px',
                        alignItems: 'center',
                        textAlign: 'center',
                    }}
                >
                    <button
                        onClick={scrollToTop}
                        style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '6px',
                            padding: '10px 18px',
                            borderRadius: '100px',
                            background: '#f2f2f4',
                            border: '1px solid rgba(0, 0, 0, 0.06)',
                            color: '#111111',
                            fontFamily: "'Inter', sans-serif",
                            fontSize: '0.78rem',
                            fontWeight: 500,
                            cursor: 'pointer',
                        }}
                    >
                        <ArrowUp size={15} />
                        <span>Back to Top</span>
                    </button>

                    <div>
                        <div style={{ fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: '1rem', color: '#111111' }}>
                            K Modha Vignesh
                        </div>
                        <div style={{ fontFamily: "'Inter', sans-serif", fontSize: '0.75rem', color: '#88888c', marginTop: '2px' }}>
                            Video Editor & Motion Graphic Designer
                        </div>
                    </div>

                    <div style={{ fontFamily: "'Inter', sans-serif", fontSize: '0.72rem', color: '#aaaaae' }}>
                        © {new Date().getFullYear()} Vignesh. All rights reserved.
                    </div>
                </div>
            </div>
        </section>
    );
};

export default MobileContact;
