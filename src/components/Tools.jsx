import React from 'react';
import { motion } from 'framer-motion';

/* ── Real Industry-Standard Logos with Calibrated Optical Scale Multipliers ── */
const logos = [
    {
        id: 'aftereffects',
        name: 'Adobe After Effects',
        src: '/logos/after%20effects.webp',
        scale: 0.86,
    },
    {
        id: 'illustrator',
        name: 'Adobe Illustrator',
        src: '/logos/adobe-illustrator-icon-free-png.webp',
        scale: 1.17,
    },
    {
        id: 'photoshop',
        name: 'Adobe Photoshop',
        src: '/logos/adobe-photoshop-logo-on-a-transparent-background-free-png.webp',
        scale: 1.04,
    },
    {
        id: 'premiere',
        name: 'Adobe Premiere Pro',
        src: '/logos/adobe-premiere-pro-icon-free-png.webp',
        scale: 1.27,
    },
    {
        id: 'antigravity',
        name: 'Antigravity',
        src: '/logos/antigravity.webp',
        scale: 0.86,
    },
    {
        id: 'blender',
        name: 'Blender',
        src: '/logos/blender.webp',
        scale: 0.86,
    },
    {
        id: 'chatgpt',
        name: 'ChatGPT',
        src: '/logos/chatgpt.webp',
        scale: 0.86,
    },
    {
        id: 'claude-code',
        name: 'Claude Code',
        src: '/logos/claude-code.webp',
        scale: 0.86,
    },
    {
        id: 'davinci',
        name: 'DaVinci Resolve',
        src: '/logos/davinci-resolve-app-icon-on-transparent-background-free-png.webp',
        scale: 1.08,
    },
    {
        id: 'google-flow',
        name: 'Google Flow',
        src: '/logos/google-flow.webp',
        scale: 0.86,
    },
    {
        id: 'runway',
        name: 'RunwayML',
        src: '/logos/runway.webp',
        scale: 0.86,
    },
];

/* Doubled array for seamless, continuous infinite marquee loop */
const scrollerItems = [...logos, ...logos];

const Tools = () => {
    return (
        <motion.section
            id="tools"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.05 }}
            style={{
                position: 'relative',
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: 'clamp(70px, 8vw, 110px) 0',
                background: '#ffffff',
                borderTop: '1px solid rgba(0, 0, 0, 0.06)',
                color: '#111111',
                overflow: 'hidden',
            }}
        >
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');

                /* Infinite marquee scroll - continuous uninterrupted movement */
                @keyframes logoMarquee {
                    0% {
                        transform: translateX(0);
                    }
                    100% {
                        transform: translateX(-50%);
                    }
                }

                .logo-scroller-track {
                    display: flex;
                    align-items: center;
                    gap: clamp(48px, 6vw, 84px);
                    width: max-content;
                    animation: logoMarquee 34s linear infinite;
                    will-change: transform;
                    transform: translate3d(0, 0, 0);
                }

                /* Logo items glide smoothly without stopping on hover */
                .logo-scroller-item {
                    transition: transform 0.3s ease;
                }

                .logo-scroller-item:hover {
                    transform: scale(1.06);
                }
            `}</style>

            {/* ── Top Header Section ── */}
            <div
                style={{
                    position: 'relative',
                    zIndex: 10,
                    textAlign: 'center',
                    maxWidth: '840px',
                    padding: '0 24px',
                    marginBottom: 'clamp(44px, 5vw, 68px)',
                }}
            >
                {/* Pill: — Platforms — */}
                <motion.div
                    initial={{ opacity: 0, y: -15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '8px',
                        padding: '6px 18px',
                        borderRadius: '100px',
                        background: 'rgba(0, 0, 0, 0.04)',
                        border: '1px solid rgba(0, 0, 0, 0.08)',
                        fontFamily: "'Inter', sans-serif",
                        fontSize: '0.75rem',
                        fontWeight: 500,
                        color: '#4b4b50',
                        letterSpacing: '0.04em',
                        marginBottom: '16px',
                    }}
                >
                    <span style={{ color: '#ea580c' }}>—</span>
                    <span>Platforms</span>
                    <span style={{ color: '#ea580c' }}>—</span>
                </motion.div>

                {/* Semi-Bold Headline */}
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                    style={{
                        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
                        fontWeight: 600,
                        fontSize: 'clamp(2.2rem, 4.6vw, 3.8rem)',
                        lineHeight: 1.12,
                        letterSpacing: '-0.02em',
                        color: '#111111',
                        margin: '0 0 14px 0',
                    }}
                >
                    Mastering Every Major<br />
                    Editing & AI Production Tool
                </motion.h2>

                {/* Subtitle */}
                <motion.p
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: 0.2 }}
                    style={{
                        fontFamily: "'Inter', sans-serif",
                        fontSize: 'clamp(0.95rem, 1.25vw, 1.05rem)',
                        color: '#55555a',
                        lineHeight: 1.55,
                        maxWidth: '580px',
                        margin: '0 auto',
                    }}
                >
                    Always adapting to the latest creative &amp; AI shifts — blending hands-on manual craft with next-gen AI tools and a sharp design eye so both traditional edits and AI-driven video production feel seamless and ahead of the trend.
                </motion.p>

                {/* Tool Names List */}
                <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.25 }}
                    style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        justifyContent: 'center',
                        gap: '8px',
                        maxWidth: '680px',
                        margin: '20px auto 0',
                    }}
                >
                    {logos.map((tool) => (
                        <span
                            key={tool.id}
                            style={{
                                fontFamily: "'Inter', sans-serif",
                                fontSize: '0.76rem',
                                fontWeight: 500,
                                color: '#333336',
                                background: 'rgba(0, 0, 0, 0.04)',
                                border: '1px solid rgba(0, 0, 0, 0.08)',
                                padding: '5px 12px',
                                borderRadius: '100px',
                                whiteSpace: 'nowrap',
                            }}
                        >
                            {tool.name}
                        </span>
                    ))}
                </motion.div>
            </div>

            {/* ── Centered Stage: Concentric Rings + Orange Glow + Scroller ── */}
            <div
                style={{
                    position: 'relative',
                    width: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    minHeight: '260px',
                }}
            >
                {/* ── Radiant Orange Radial Gradient (Dead Center behind the scroller) ── */}
                <div
                    style={{
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)',
                        width: 'min(90vw, 750px)',
                        height: 'min(90vw, 750px)',
                        borderRadius: '50%',
                        background: 'radial-gradient(circle, rgba(234, 88, 12, 0.28) 0%, rgba(249, 115, 22, 0.14) 36%, rgba(251, 146, 60, 0.04) 58%, transparent 74%)',
                        pointerEvents: 'none',
                        zIndex: 1,
                    }}
                />

                {/* ── Concentric Orbit Rings (Dead Center) ── */}
                <div
                    style={{
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)',
                        width: '360px',
                        height: '360px',
                        borderRadius: '50%',
                        border: '1px solid rgba(0, 0, 0, 0.07)',
                        pointerEvents: 'none',
                        zIndex: 1,
                    }}
                />
                <div
                    style={{
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)',
                        width: '620px',
                        height: '620px',
                        borderRadius: '50%',
                        border: '1px solid rgba(0, 0, 0, 0.05)',
                        pointerEvents: 'none',
                        zIndex: 1,
                    }}
                />
                <div
                    style={{
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)',
                        width: '920px',
                        height: '920px',
                        borderRadius: '50%',
                        border: '1px solid rgba(0, 0, 0, 0.035)',
                        pointerEvents: 'none',
                        zIndex: 1,
                    }}
                />

                {/* Horizontal Guide Axis Line running through the dead center */}
                <div
                    style={{
                        position: 'absolute',
                        top: '50%',
                        left: 0,
                        right: 0,
                        height: '1px',
                        background: 'linear-gradient(90deg, transparent 0%, rgba(0, 0, 0, 0.04) 15%, rgba(0, 0, 0, 0.12) 50%, rgba(0, 0, 0, 0.04) 85%, transparent 100%)',
                        pointerEvents: 'none',
                        zIndex: 2,
                    }}
                />

                {/* ── Horizontal Mask Scroller with Deeper Left & Right Mask Fade (Centered) ── */}
                <div
                    className="logo-scroller-container"
                    style={{
                        position: 'relative',
                        width: '100%',
                        maxWidth: '1280px',
                        margin: '0 auto',
                        zIndex: 10,
                        overflow: 'hidden',
                        padding: '36px 0',
                        /* Increased mask from left and right side for deep centering */
                        maskImage: 'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.05) 10%, rgba(0,0,0,0.4) 22%, black 32%, black 68%, rgba(0,0,0,0.4) 78%, rgba(0,0,0,0.05) 90%, transparent 100%)',
                        WebkitMaskImage: 'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.05) 10%, rgba(0,0,0,0.4) 22%, black 32%, black 68%, rgba(0,0,0,0.4) 78%, rgba(0,0,0,0.05) 90%, transparent 100%)',
                    }}
                >
                    <div className="logo-scroller-track">
                        {scrollerItems.map((tool, idx) => (
                            <div
                                key={`${tool.id}-${idx}`}
                                className="logo-scroller-item"
                                title={tool.name}
                                style={{
                                    position: 'relative',
                                    width: 'clamp(100px, 9.5vw, 135px)',
                                    height: 'clamp(100px, 9.5vw, 135px)',
                                    flexShrink: 0,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    cursor: 'pointer',
                                    zIndex: 2,
                                }}
                            >
                                <img
                                    src={tool.src}
                                    alt={tool.name}
                                    style={{
                                        width: '100%',
                                        height: '100%',
                                        objectFit: 'contain',
                                        display: 'block',
                                        userSelect: 'none',
                                        pointerEvents: 'none',
                                        /* Optical scale compensation to normalize transparent padding */
                                        transform: `scale(${tool.scale})`,
                                        transformOrigin: 'center center',
                                    }}
                                    loading="lazy"
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </motion.section>
    );
};

export default Tools;
