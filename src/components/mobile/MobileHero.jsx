import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Sparkles, Play, ArrowUpRight } from 'lucide-react';
import profileMainImg from '../../assets/profile-main.png';

const MobileHero = () => {
    const scrollToWorks = (e) => {
        e.preventDefault();
        const el = document.getElementById('works');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
    };

    const scrollToContact = (e) => {
        e.preventDefault();
        const el = document.getElementById('contact');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section
            id="hero"
            style={{
                position: 'relative',
                width: '100%',
                minHeight: '94vh',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'space-between',
                paddingTop: '80px',
                paddingBottom: '24px',
                paddingLeft: '16px',
                paddingRight: '16px',
                background: '#ffffff',
                overflow: 'hidden',
            }}
        >
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@400;500;600;700;800;900&display=swap');

                .mobile-hero-title {
                    font-family: 'Bebas Neue', 'Impact', sans-serif;
                    font-size: clamp(4.5rem, 21vw, 6.8rem);
                    line-height: 0.88;
                    text-transform: uppercase;
                    text-align: center;
                    letter-spacing: -0.01em;
                    background: linear-gradient(180deg,
                        #0a0a0a 0%,
                        #1a1a1a 45%,
                        #800000 68%,
                        #cc1100 85%,
                        #e61a00 100%
                    );
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                    margin: 0;
                    padding: 0;
                }

                .mobile-role-text {
                    font-family: 'Inter', sans-serif;
                    font-weight: 800;
                    font-size: 0.82rem;
                    color: #111111;
                    letter-spacing: 0.04em;
                    line-height: 1.25;
                    text-transform: uppercase;
                }
            `}</style>

            {/* Grain Texture */}
            <div
                style={{
                    position: 'absolute',
                    inset: 0,
                    zIndex: 1,
                    pointerEvents: 'none',
                    opacity: 0.4,
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.22'/%3E%3C/svg%3E")`,
                }}
            />

            {/* Atmospheric subtle radial glow */}
            <div
                style={{
                    position: 'absolute',
                    top: '25%',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: '320px',
                    height: '320px',
                    borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(204, 17, 0, 0.08) 0%, transparent 70%)',
                    pointerEvents: 'none',
                    filter: 'blur(50px)',
                    zIndex: 1,
                }}
            />

            {/* Top header badge */}
            <motion.div
                initial={{ opacity: 0, y: -16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '5px 14px',
                    borderRadius: '100px',
                    background: 'rgba(0, 0, 0, 0.04)',
                    border: '1px solid rgba(0, 0, 0, 0.07)',
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '0.68rem',
                    fontWeight: 700,
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color: '#555558',
                    zIndex: 2,
                    marginBottom: '8px',
                }}
            >
                <Sparkles size={12} color="#cc1100" />
                <span>Motion & Visual Storyteller</span>
            </motion.div>

            {/* Big Headline */}
            <motion.div
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                style={{ zIndex: 2, textAlign: 'center', width: '100%' }}
            >
                <h1 className="mobile-hero-title">PORTFOLIO</h1>
            </motion.div>

            {/* Subject Image with frame & backdrop */}
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
                style={{
                    position: 'relative',
                    width: '100%',
                    maxWidth: '340px',
                    height: '38vh',
                    minHeight: '270px',
                    maxHeight: '360px',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'flex-end',
                    zIndex: 3,
                    margin: '8px 0',
                }}
            >
                {/* Clean cutout of profile photo */}
                <img
                    src={profileMainImg}
                    alt="Vignesh - Professional Video Editor & Motion Designer"
                    style={{
                        height: '100%',
                        width: 'auto',
                        objectFit: 'contain',
                        filter: 'grayscale(100%) contrast(1.1) brightness(0.98)',
                        WebkitMaskImage: 'linear-gradient(to top, transparent 0%, black 14%, black 100%)',
                        maskImage: 'linear-gradient(to top, transparent 0%, black 14%, black 100%)',
                    }}
                />

                {/* Floating Experience Badge */}
                <div
                    style={{
                        position: 'absolute',
                        right: '8px',
                        bottom: '30px',
                        padding: '8px 14px',
                        borderRadius: '16px',
                        background: 'rgba(255, 255, 255, 0.92)',
                        backdropFilter: 'blur(16px)',
                        WebkitBackdropFilter: 'blur(16px)',
                        border: '1px solid rgba(0, 0, 0, 0.08)',
                        boxShadow: '0 8px 24px rgba(0, 0, 0, 0.1)',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'flex-start',
                    }}
                >
                    <span
                        style={{
                            fontFamily: "'Inter', sans-serif",
                            fontSize: '0.62rem',
                            fontWeight: 700,
                            textTransform: 'uppercase',
                            letterSpacing: '0.08em',
                            color: '#cc1100',
                        }}
                    >
                        Active Pro
                    </span>
                    <span
                        style={{
                            fontFamily: "'Inter', sans-serif",
                            fontSize: '0.85rem',
                            fontWeight: 800,
                            color: '#111111',
                        }}
                    >
                        VDart & Rategle
                    </span>
                </div>
            </motion.div>

            {/* Bottom Content: Role labels & CTAs */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.4 }}
                style={{
                    width: '100%',
                    maxWidth: '380px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '14px',
                    zIndex: 4,
                }}
            >
                {/* Roles with red bars */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{ display: 'flex', gap: '3px', transform: 'skewX(-14deg)' }}>
                        <div style={{ width: '3px', height: '28px', background: '#cc1100', borderRadius: '1px' }} />
                        <div style={{ width: '3px', height: '28px', background: '#cc1100', borderRadius: '1px' }} />
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                        <span className="mobile-role-text">Professional Video Editor</span>
                        <span className="mobile-role-text" style={{ color: '#555558' }}>Motion Graphic Designer</span>
                    </div>
                </div>

                {/* Primary & Secondary Buttons */}
                <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '10px', width: '100%' }}>
                    <a
                        href="#works"
                        onClick={scrollToWorks}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '8px',
                            padding: '13px 18px',
                            borderRadius: '100px',
                            background: '#111111',
                            color: '#ffffff',
                            textDecoration: 'none',
                            fontFamily: "'Inter', sans-serif",
                            fontWeight: 700,
                            fontSize: '0.88rem',
                            boxShadow: '0 8px 20px rgba(0, 0, 0, 0.15)',
                        }}
                    >
                        <Play size={14} fill="#ffffff" />
                        <span>View Works</span>
                    </a>

                    <a
                        href="#contact"
                        onClick={scrollToContact}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '6px',
                            padding: '13px 16px',
                            borderRadius: '100px',
                            background: '#f2f2f4',
                            border: '1px solid rgba(0, 0, 0, 0.08)',
                            color: '#111111',
                            textDecoration: 'none',
                            fontFamily: "'Inter', sans-serif",
                            fontWeight: 700,
                            fontSize: '0.88rem',
                        }}
                    >
                        <span>Contact</span>
                        <ArrowUpRight size={15} />
                    </a>
                </div>

                {/* Micro bounce scroll indicator */}
                <motion.div
                    animate={{ y: [0, 6, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                    style={{ color: '#99999f', marginTop: '2px' }}
                >
                    <ArrowDown size={17} />
                </motion.div>
            </motion.div>
        </section>
    );
};

export default MobileHero;
