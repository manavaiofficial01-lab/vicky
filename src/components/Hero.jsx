import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
const profileMainImg = '/profile-main.png';

/* ── Animation Variants ──────────────────────────────────────── */
const fadeUp = (delay = 0) => ({ hidden: { opacity: 0, y: 40 }, show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1], delay } } });
const fadeDown = (delay = 0) => ({ hidden: { opacity: 0, y: -30 }, show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1], delay } } });
const fadeLeft = (delay = 0) => ({ hidden: { opacity: 0, x: -50 }, show: { opacity: 1, x: 0, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1], delay } } });
const titleAnim = {
    hidden: { opacity: 0, scaleX: 0.7, y: 60 },
    show: { opacity: 1, scaleX: 1, y: 0, transition: { duration: 1.3, ease: [0.16, 1, 0.3, 1], delay: 0.15 } },
};
const subjectAnim = {
    hidden: { opacity: 0, y: 120 },
    show: { opacity: 1, y: 0, transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.45 } },
};

const Hero = () => {
    const { scrollYProgress } = useScroll();
    const scale = useTransform(scrollYProgress, [0, 0.18], [1, 0.93]);
    const opacity = useTransform(scrollYProgress, [0, 0.16], [1, 0.5]);
    const y = useTransform(scrollYProgress, [0, 0.18], [0, 40]);

    return (
        <motion.section
            id="hero"
            initial="hidden"
            animate="show"
            style={{
                position: 'sticky',
                top: 0,
                width: '100%',
                height: '100vh',
                overflow: 'hidden',
                background: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 1,
                scale,
                opacity,
                y,
                transformOrigin: 'center 40%',
                willChange: 'transform, opacity',
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
            }}
        >
            {/* Google Fonts */}
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Anton&family=Inter:wght@300;400;600;700;800&display=swap');

                .hero-title {
                    font-family: 'Impact', 'Anton', sans-serif;
                    font-weight: 400;
                    font-size: clamp(5.5rem, 18.5vw, 19rem);
                    line-height: 0.9;
                    text-transform: uppercase;
                    text-align: center;
                    background: linear-gradient(180deg,
                        #0a0a0a 0%,
                        #0a0a0a 40%,
                        #7a0000 62%,
                        #cc1100 80%,
                        #ee1111 100%
                    );
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                    margin: 0;
                    padding: 0;
                    letter-spacing: 0.015em;
                    transform-origin: center;
                }

                /* Mobile: make the text fill the width & stand tall */
                @media (max-width: 640px) {
                    .hero-title {
                        font-size: 20vw;
                        line-height: 0.9;
                        letter-spacing: 0;
                        width: 100vw;
                        padding: 0 4px;
                    }
                    .hero-title-wrapper {
                        top: 12% !important;
                        transform: none !important;
                    }
                }

                .hero-label {
                    font-family: 'Inter', sans-serif;
                    font-weight: 500;
                    letter-spacing: 0.2em;
                    color: #555;
                    text-transform: uppercase;
                    font-size: clamp(0.55rem, 0.9vw, 0.75rem);
                }

                @media (max-width: 640px) {
                    .hero-label {
                        font-size: 0.6rem;
                        letter-spacing: 0.12em;
                    }
                }

                .role-text {
                    font-family: 'Inter', sans-serif;
                    font-weight: 800;
                    font-size: clamp(0.95rem, 2.2vw, 1.5rem);
                    color: #111;
                    letter-spacing: 0.03em;
                    line-height: 1.15;
                    text-transform: uppercase;
                }

                @media (max-width: 640px) {
                    .role-text {
                        font-size: 0.85rem;
                    }
                }
            `}</style>

            {/* ── Top-left label ── */}
            <motion.div
                variants={fadeDown(0.2)}
                className="hero-label"
                style={{ position: 'absolute', top: 'clamp(28px,4vw,52px)', left: 'clamp(28px,4vw,64px)', zIndex: 20 }}
            >
                CREATIVE THINKING
            </motion.div>

            {/* ── Top-right label ── */}
            <motion.div
                variants={fadeDown(0.3)}
                className="hero-label"
                style={{ position: 'absolute', top: 'clamp(28px,4vw,52px)', right: 'clamp(28px,4vw,64px)', zIndex: 20 }}
            >
                VISUAL EXECUTION
            </motion.div>

            {/* ── Giant PORTFOLIO text — behind person ── */}
            <div className="hero-title-wrapper" style={{ position: 'absolute', zIndex: 2, width: '100%', display: 'flex', justifyContent: 'center', top: '50%', transform: 'translateY(-50%)' }}>
                <motion.h1 variants={titleAnim} className="hero-title">
                 PORTFOLIO
                </motion.h1>
            </div>

            {/* ── Subject image — rises from below, then floats ── */}
            <motion.div
                variants={subjectAnim}
                style={{
                    position: 'absolute',
                    bottom: '-6%',
                    zIndex: 5,
                    height: '96%',
                    width: '100%',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'flex-end',
                    pointerEvents: 'none',
                }}
            >
                <img
                    src={profileMainImg}
                    alt="Vignesh — Video Editor & Motion Designer"
                    style={{
                        height: '100%',
                        width: 'auto',
                        objectFit: 'contain',
                        transformOrigin: 'bottom center',
                        WebkitMaskImage: 'linear-gradient(to top, transparent 0%, black 12%, black 100%)',
                        maskImage: 'linear-gradient(to top, transparent 0%, black 12%, black 100%)',
                    }}
                />
            </motion.div>

            {/* ── Bottom-left: // VIDEO EDITOR / MOTION DESIGNER ── */}
            <motion.div
                variants={fadeLeft(0.85)}
                style={{
                    position: 'absolute',
                    bottom: 'clamp(28px,5vw,60px)',
                    left: 'clamp(28px,4vw,64px)',
                    zIndex: 20,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '13px',
                }}
            >
                {/* Red double-slash */}
                <div style={{ display: 'flex', gap: '5px', transform: 'skewX(-14deg)' }}>
                    {[0, 1].map(i => (
                        <motion.div
                            key={i}
                            initial={{ scaleY: 0 }}
                            animate={{ scaleY: 1 }}
                            transition={{ duration: 0.5, delay: 1.05 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                            style={{
                                width: 'clamp(3px,0.35vw,4px)',
                                height: 'clamp(20px,2.2vw,28px)',
                                background: '#e00000',
                                borderRadius: '1px',
                                transformOrigin: 'top',
                            }}
                        />
                    ))}
                </div>

                {/* Role label */}
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                    {['Creative Editor'].map((line, i) => (
                        <motion.span
                            key={line}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 1.0 + i * 0.12, ease: [0.16, 1, 0.3, 1] }}
                            className="role-text"
                        >
                            {line.toUpperCase()}
                        </motion.span>
                    ))}
                </div>
            </motion.div>

            {/* ── Scroll arrow ── */}
            <motion.div
                variants={fadeUp(1.4)}
                style={{
                    position: 'absolute',
                    bottom: 'clamp(28px,5vw,60px)',
                    right: 'clamp(28px,4vw,64px)',
                    zIndex: 20,
                    color: '#888',
                }}
            >
                <motion.div
                    animate={{ y: [0, 9, 0] }}
                    transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                >
                    <ArrowDown size={20} />
                </motion.div>
            </motion.div>
        </motion.section>
    );
};

export default Hero;
