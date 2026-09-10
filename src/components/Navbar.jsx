import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';

const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Tools', href: '#tools' },
    { name: 'Works', href: '#works' },
    { name: 'Contact', href: '#contact' },
];

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('');

    const [modalActive, setModalActive] = useState(false);

    useEffect(() => {
        const checkModal = () => {
            setModalActive(document.body.classList.contains('modal-open'));
        };
        const observer = new MutationObserver(checkModal);
        observer.observe(document.body, { attributes: true, attributeFilter: ['class'] });
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 30);

            const sections = ['works', 'tools', 'about', 'contact'];
            const current = sections.find((section) => {
                const el = document.getElementById(section);
                if (el) {
                    const rect = el.getBoundingClientRect();
                    return rect.top <= 200 && rect.bottom >= 200;
                }
                return false;
            });
            if (current) setActiveSection(current);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollTo = (e, href) => {
        e.preventDefault();
        setMobileOpen(false);
        if (href === '#') {
            window.scrollTo({ top: 0, behavior: 'smooth' });
            return;
        }
        const target = document.querySelector(href);
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <>
            <motion.header
                className="site-header"
                initial={{ y: -60, opacity: 0 }}
                animate={{
                    y: modalActive ? -100 : 0,
                    opacity: modalActive ? 0 : 1,
                }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                style={{
                    position: 'fixed',
                    top: '20px',
                    left: 0,
                    right: 0,
                    zIndex: 9999,
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    pointerEvents: modalActive ? 'none' : 'auto',
                    padding: '0 16px',
                }}
            >
                {/* ── Apple Liquid Glass Pill Container ── */}
                <div
                    className="glass-navbar"
                    style={{
                        position: 'relative',
                        width: 'fit-content',
                        maxWidth: 'min(94vw, 840px)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 'clamp(14px, 2.5vw, 36px)',
                        padding: '7px 8px 7px 18px',
                        borderRadius: '9999px',
                        pointerEvents: 'auto',

                        /* Apple Premium Light Frosted Glass */
                        background: 'linear-gradient(180deg, rgba(255, 255, 255, 0.88) 0%, rgba(255, 255, 255, 0.68) 100%)',
                        backdropFilter: 'blur(56px) saturate(180%) contrast(200%)',
                        WebkitBackdropFilter: 'blur(56px) saturate(180%) contrast(200%)',

                        border: '1px solid rgba(0, 0, 0, 0.08)',
                        borderTop: '1px solid rgba(255, 255, 255, 0.95)',
                        borderBottom: '1px solid rgba(0, 0, 0, 0.06)',

                        boxShadow: scrolled
                            ? '0 20px 40px -10px rgba(0, 0, 0, 0.12), 0 4px 12px rgba(0, 0, 0, 0.06), inset 0 1px 1px 0 rgba(255, 255, 255, 1)'
                            : '0 14px 32px -10px rgba(0, 0, 0, 0.08), 0 2px 8px rgba(0, 0, 0, 0.04), inset 0 1px 1px 0 rgba(255, 255, 255, 1)',
                        transition: 'all 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
                    }}
                >
                    {/* ── Left: Logo & Brand ── */}
                    <a
                        href="#"
                        onClick={(e) => scrollTo(e, '#')}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '10px',
                            textDecoration: 'none',
                            color: '#111111',
                            userSelect: 'none',
                            paddingRight: '6px',
                        }}
                    >
                        {/* Sparkle Icon badge in black */}
                        <div
                            style={{
                                width: '30px',
                                height: '30px',
                                borderRadius: '9px',
                                background: '#111111',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                flexShrink: 0,
                                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.15)',
                                transition: 'transform 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                            }}
                            className="logo-icon"
                        >
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="#ffffff">
                                <path d="M12 0C12 6.627 6.627 12 0 12C6.627 12 12 17.373 12 24C12 17.373 17.373 12 24 12C17.373 12 12 6.627 12 0Z" />
                            </svg>
                        </div>

                        {/* Brand Name */}
                        <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
                            <span
                                style={{
                                    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
                                    fontSize: '1.08rem',
                                    fontWeight: 700,
                                    letterSpacing: '-0.02em',
                                    color: '#111111',
                                }}
                            >
                                Vicky
                            </span>
                            <span
                                style={{
                                    fontFamily: "'Inter', sans-serif",
                                    fontSize: '0.65rem',
                                    fontWeight: 700,
                                    letterSpacing: '0.08em',
                                    textTransform: 'uppercase',
                                    color: '#cc1100',
                                    background: 'rgba(204, 17, 0, 0.08)',
                                    border: '1px solid rgba(204, 17, 0, 0.18)',
                                    padding: '2px 7px',
                                    borderRadius: '100px',
                                }}
                            >
                                Editor
                            </span>
                        </div>
                    </a>

                    {/* ── Center: Desktop Nav Links ── */}
                    <nav
                        className="desktop-nav"
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 'clamp(6px, 1.5vw, 20px)',
                        }}
                    >
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                onClick={(e) => scrollTo(e, link.href)}
                                className="nav-link"
                                style={{
                                    fontFamily: "'Inter', sans-serif",
                                    fontSize: '0.88rem',
                                    fontWeight: 500,
                                    color: '#333336',
                                    textDecoration: 'none',
                                    padding: '6px 14px',
                                    borderRadius: '100px',
                                    transition: 'all 0.22s ease',
                                    letterSpacing: '-0.01em',
                                }}
                            >
                                {link.name}
                            </a>
                        ))}
                    </nav>

                    {/* ── Right: CTA Button + Mobile Toggle ── */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        {/* Get Started Black Pill Button */}
                        <motion.a
                            href="#contact"
                            onClick={(e) => scrollTo(e, '#contact')}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="get-started-btn"
                            style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '6px',
                                background: '#111111',
                                color: '#ffffff',
                                padding: '9px 20px',
                                borderRadius: '9999px',
                                textDecoration: 'none',
                                fontFamily: "'Inter', sans-serif",
                                fontSize: '0.88rem',
                                fontWeight: 600,
                                letterSpacing: '-0.01em',
                                boxShadow: '0 4px 14px rgba(0, 0, 0, 0.18)',
                                whiteSpace: 'nowrap',
                                transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
                            }}
                        >
                            <span>Let's Talk</span>
                            <ArrowUpRight size={16} strokeWidth={2.4} />
                        </motion.a>

                        {/* Mobile Menu Toggle Button */}
                        <button
                            type="button"
                            onClick={() => setMobileOpen(!mobileOpen)}
                            className="mobile-toggle"
                            aria-label="Toggle Navigation Menu"
                            style={{
                                display: 'none',
                                alignItems: 'center',
                                justifyContent: 'center',
                                width: '36px',
                                height: '36px',
                                borderRadius: '50%',
                                background: 'rgba(0, 0, 0, 0.05)',
                                border: '1px solid rgba(0, 0, 0, 0.08)',
                                color: '#111111',
                                cursor: 'pointer',
                                padding: 0,
                            }}
                        >
                            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
                        </button>
                    </div>
                </div>
            </motion.header>

            {/* ── Mobile Navigation Drawer ── */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -15, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -15, scale: 0.95 }}
                        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                        style={{
                            position: 'fixed',
                            top: '80px',
                            left: '16px',
                            right: '16px',
                            zIndex: 9998,
                            margin: '0 auto',
                            maxWidth: '400px',
                            background: 'rgba(255, 255, 255, 0.95)',
                            backdropFilter: 'blur(28px) saturate(180%)',
                            WebkitBackdropFilter: 'blur(28px) saturate(180%)',
                            border: '1px solid rgba(0, 0, 0, 0.08)',
                            borderRadius: '24px',
                            padding: '16px',
                            boxShadow: '0 24px 50px rgba(0, 0, 0, 0.12), inset 0 1px 1px rgba(255, 255, 255, 1)',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '8px',
                        }}
                    >
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                onClick={(e) => scrollTo(e, link.href)}
                                style={{
                                    fontFamily: "'Inter', sans-serif",
                                    fontSize: '0.95rem',
                                    fontWeight: 500,
                                    color: '#111111',
                                    textDecoration: 'none',
                                    padding: '11px 16px',
                                    borderRadius: '14px',
                                    background: 'rgba(0, 0, 0, 0.03)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                    transition: 'all 0.2s ease',
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.background = 'rgba(0, 0, 0, 0.06)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.background = 'rgba(0, 0, 0, 0.03)';
                                }}
                            >
                                <span>{link.name}</span>
                                <ArrowUpRight size={16} opacity={0.6} />
                            </a>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Embedded styles for hover effects and media queries */}
            <style>{`
                .nav-link:hover {
                    color: #000000 !important;
                    background: rgba(0, 0, 0, 0.06) !important;
                }

                .get-started-btn:hover {
                    box-shadow: 0 6px 22px rgba(0, 0, 0, 0.3) !important;
                    transform: translateY(-1px);
                }

                .glass-navbar:hover .logo-icon {
                    transform: rotate(90deg);
                }

                @media (max-width: 768px) {
                    .desktop-nav {
                        display: none !important;
                    }
                    .mobile-toggle {
                        display: inline-flex !important;
                    }
                    .glass-navbar {
                        padding: 6px 8px 6px 14px !important;
                        width: calc(100% - 16px) !important;
                    }
                    .get-started-btn {
                        padding: 7px 14px !important;
                        font-size: 0.82rem !important;
                    }
                }
            `}</style>
        </>
    );
};

export default Navbar;
