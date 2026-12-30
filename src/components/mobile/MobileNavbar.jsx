import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone, Download, MessageCircle, ArrowUpRight, FileText } from 'lucide-react';

const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Tools', href: '#tools' },
    { name: 'Achievements', href: '#achievements' },
    { name: 'Works', href: '#works' },
    { name: 'Contact', href: '#contact' },
];

const MobileNavbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [modalActive, setModalActive] = useState(false);

    // Watch for modal-open class on body to hide navbar when lightbox is active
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
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Prevent background scrolling when menu is open
    useEffect(() => {
        if (menuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => {
            document.body.style.overflow = '';
        };
    }, [menuOpen]);

    const handleNavigate = (e, href) => {
        e.preventDefault();
        setMenuOpen(false);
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
                initial={{ y: -60, opacity: 0 }}
                animate={{
                    y: modalActive ? -100 : 0,
                    opacity: modalActive ? 0 : 1,
                }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                style={{
                    position: 'fixed',
                    top: '12px',
                    left: '12px',
                    right: '12px',
                    zIndex: 9990,
                    pointerEvents: modalActive ? 'none' : 'auto',
                }}
            >
                <div
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '10px 16px',
                        borderRadius: '24px',
                        background: scrolled
                            ? 'rgba(255, 255, 255, 0.94)'
                            : 'rgba(255, 255, 255, 0.88)',
                        backdropFilter: 'blur(12px) saturate(130%)',
                        WebkitBackdropFilter: 'blur(12px) saturate(130%)',
                        border: '1px solid rgba(0, 0, 0, 0.08)',
                        boxShadow: scrolled
                            ? '0 12px 30px -6px rgba(0, 0, 0, 0.1), 0 4px 10px rgba(0, 0, 0, 0.04)'
                            : '0 8px 24px -6px rgba(0, 0, 0, 0.06)',
                        transition: 'all 0.3s ease',
                    }}
                >
                    {/* Brand / Logo */}
                    <a
                        href="#"
                        onClick={(e) => handleNavigate(e, '#')}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '10px',
                            textDecoration: 'none',
                        }}
                    >
                        <div
                            style={{
                                width: '34px',
                                height: '34px',
                                borderRadius: '10px',
                                background: '#111111',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                color: '#ffffff',
                                fontFamily: "'Inter', sans-serif",
                                fontWeight: 800,
                                fontSize: '1.05rem',
                                letterSpacing: '-0.02em',
                                boxShadow: '0 3px 10px rgba(0, 0, 0, 0.15)',
                            }}
                        >
                            V
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                <span
                                    style={{
                                        fontFamily: "'Inter', sans-serif",
                                        fontWeight: 800,
                                        fontSize: '0.95rem',
                                        color: '#111111',
                                        letterSpacing: '-0.02em',
                                    }}
                                >
                                    Vignesh
                                </span>
                                <span
                                    style={{
                                        width: '6px',
                                        height: '6px',
                                        borderRadius: '50%',
                                        background: '#15803d',
                                        display: 'inline-block',
                                    }}
                                />
                            </div>
                            <span
                                style={{
                                    fontFamily: "'Inter', sans-serif",
                                    fontSize: '0.65rem',
                                    color: '#66666a',
                                    fontWeight: 500,
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.04em',
                                }}
                            >
                                Video & Motion
                            </span>
                        </div>
                    </a>

                    {/* Right action group */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <a
                            href="tel:+919442011620"
                            style={{
                                width: '38px',
                                height: '38px',
                                borderRadius: '50%',
                                background: '#f2f2f4',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                color: '#111111',
                                textDecoration: 'none',
                                border: '1px solid rgba(0, 0, 0, 0.06)',
                            }}
                            aria-label="Call Vicky"
                        >
                            <Phone size={17} />
                        </a>

                        <button
                            onClick={() => setMenuOpen(!menuOpen)}
                            style={{
                                width: '38px',
                                height: '38px',
                                borderRadius: '50%',
                                background: menuOpen ? '#111111' : '#f2f2f4',
                                color: menuOpen ? '#ffffff' : '#111111',
                                border: '1px solid rgba(0, 0, 0, 0.06)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                cursor: 'pointer',
                                transition: 'all 0.2s ease',
                            }}
                            aria-label="Toggle navigation menu"
                        >
                            {menuOpen ? <X size={18} /> : <Menu size={18} />}
                        </button>
                    </div>
                </div>
            </motion.header>

            {/* Mobile Fullscreen Slide-Down Menu Overlay */}
            <AnimatePresence>
                {menuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                        style={{
                            position: 'fixed',
                            top: 0,
                            left: 0,
                            right: 0,
                            bottom: 0,
                            zIndex: 9989,
                            background: 'rgba(255, 255, 255, 0.96)',
                            backdropFilter: 'blur(30px) saturate(180%)',
                            WebkitBackdropFilter: 'blur(30px) saturate(180%)',
                            display: 'flex',
                            flexDirection: 'column',
                            padding: '84px 20px 30px 20px',
                            justifyContent: 'space-between',
                        }}
                    >
                        {/* Nav links */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            <span
                                style={{
                                    fontFamily: "'Inter', sans-serif",
                                    fontSize: '0.72rem',
                                    fontWeight: 700,
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.12em',
                                    color: '#88888c',
                                    paddingLeft: '12px',
                                    marginBottom: '4px',
                                }}
                            >
                                Navigation
                            </span>

                            {navLinks.map((item, index) => (
                                <motion.a
                                    key={item.name}
                                    href={item.href}
                                    onClick={(e) => handleNavigate(e, item.href)}
                                    initial={{ opacity: 0, x: -16 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.05 + index * 0.05, duration: 0.3 }}
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'space-between',
                                        padding: '16px 18px',
                                        borderRadius: '16px',
                                        background: 'rgba(0, 0, 0, 0.03)',
                                        border: '1px solid rgba(0, 0, 0, 0.05)',
                                        textDecoration: 'none',
                                        fontFamily: "'Inter', sans-serif",
                                        fontWeight: 700,
                                        fontSize: '1.25rem',
                                        color: '#111111',
                                        letterSpacing: '-0.02em',
                                    }}
                                >
                                    <span>{item.name}</span>
                                    <ArrowUpRight size={20} color="#88888c" />
                                </motion.a>
                            ))}
                        </div>

                        {/* Quick Contact & Resume Actions */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                            <span
                                style={{
                                    fontFamily: "'Inter', sans-serif",
                                    fontSize: '0.72rem',
                                    fontWeight: 700,
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.12em',
                                    color: '#88888c',
                                    paddingLeft: '12px',
                                    marginBottom: '2px',
                                }}
                            >
                                Quick Connect
                            </span>

                            <a
                                href="/K MODHA VIGNESH RESUME.pdf"
                                target="_blank"
                                rel="noopener noreferrer"
                                download="K_MODHA_VIGNESH_RESUME.pdf"
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: '10px',
                                    padding: '15px',
                                    borderRadius: '16px',
                                    background: '#cc1100',
                                    color: '#ffffff',
                                    textDecoration: 'none',
                                    fontFamily: "'Inter', sans-serif",
                                    fontWeight: 700,
                                    fontSize: '0.95rem',
                                    boxShadow: '0 8px 20px rgba(204, 17, 0, 0.25)',
                                }}
                            >
                                <FileText size={18} />
                                <span>Download Resume (PDF)</span>
                                <Download size={16} />
                            </a>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                                <a
                                    href="https://wa.me/919442011620"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        gap: '8px',
                                        padding: '14px',
                                        borderRadius: '14px',
                                        background: '#f0fdf4',
                                        border: '1px solid #bbf7d0',
                                        color: '#15803d',
                                        textDecoration: 'none',
                                        fontFamily: "'Inter', sans-serif",
                                        fontWeight: 700,
                                        fontSize: '0.88rem',
                                    }}
                                >
                                    <MessageCircle size={18} />
                                    <span>WhatsApp</span>
                                </a>

                                <a
                                    href="tel:+919442011620"
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        gap: '8px',
                                        padding: '14px',
                                        borderRadius: '14px',
                                        background: '#111111',
                                        color: '#ffffff',
                                        textDecoration: 'none',
                                        fontFamily: "'Inter', sans-serif",
                                        fontWeight: 700,
                                        fontSize: '0.88rem',
                                    }}
                                >
                                    <Phone size={16} />
                                    <span>Direct Call</span>
                                </a>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default MobileNavbar;
