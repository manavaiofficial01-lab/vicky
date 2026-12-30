import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const ROLES = [
    'Creative Thinking',
    'Visual Execution',
    'Creative Direction',
    'Video Production',
    'Post-Production',
    'Motion & Design',
];

const WheelItem = ({ label, index, activeIndex, isMobile, itemHeight }) => {
    const opacity = useTransform(
        activeIndex,
        [index - 1.4, index - 1, index, index + 1, index + 1.4],
        [0, 0.28, 1, 0.28, 0]
    );
    const scale = useTransform(
        activeIndex,
        [index - 1, index, index + 1],
        [0.96, 1, 0.96]
    );

    return (
        <motion.div
            style={{
                height: `${itemHeight}px`,
                display: 'flex',
                alignItems: 'center',
                fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
                fontWeight: 600,
                fontSize: isMobile ? 'clamp(0.86rem, 3.6vw, 1.25rem)' : 'clamp(1.85rem, 3.8vw, 3.5rem)',
                letterSpacing: '-0.025em',
                lineHeight: 1.1,
                color: '#111111',
                whiteSpace: 'nowrap',
                opacity,
                scale,
                transformOrigin: 'left center',
                willChange: 'transform, opacity',
            }}
        >
            {label}
        </motion.div>
    );
};

const CreativeRoleShowcase = ({ isMobile = false }) => {
    const itemHeight = isMobile ? 56 : 88;
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start start', 'end end'],
    });

    // Smoothly scrub from index 0 (Creative Thinking) to index 5 (Motion & Design)
    const activeIndex = useTransform(
        scrollYProgress,
        [0.06, 0.92],
        [0, ROLES.length - 1]
    );

    // Translate the wheel track so the active item sits dead-center
    const trackY = useTransform(
        activeIndex,
        (idx) => -idx * itemHeight
    );

    // Subtle scroll cue fades out once user starts scrolling through items
    const hintOpacity = useTransform(scrollYProgress, [0, 0.12], [0.7, 0]);

    return (
        <section
            ref={containerRef}
            aria-label="Creative Editor Disciplines"
            style={{
                position: 'relative',
                width: '100%',
                height: isMobile ? '260vh' : '320vh',
                background: '#ffffff',
                borderTop: '1px solid rgba(0, 0, 0, 0.05)',
            }}
        >
            <div
                style={{
                    position: 'sticky',
                    top: 0,
                    height: '100vh',
                    width: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: isMobile ? '0 16px' : '0 clamp(24px, 4vw, 48px)',
                    overflow: 'hidden',
                    backfaceVisibility: 'hidden',
                    WebkitBackfaceVisibility: 'hidden',
                }}
            >
                {/* Centered Lockup: Creative Editor = [Vertical Scroll Wheel] with '=' at exact 50% center */}
                <div
                    style={{
                        display: 'grid',
                        gridTemplateColumns: '1fr auto 1fr',
                        alignItems: 'center',
                        columnGap: isMobile ? '8px' : 'clamp(14px, 1.8vw, 24px)',
                        width: '100%',
                    }}
                >
                    {/* Left Column: Right-aligned so it hugs '=' */}
                    <div
                        style={{
                            display: 'flex',
                            justifyContent: 'flex-end',
                            alignItems: 'center',
                        }}
                    >
                        <span
                            style={{
                                fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
                                fontWeight: 600,
                                fontSize: isMobile ? 'clamp(0.86rem, 3.6vw, 1.25rem)' : 'clamp(1.85rem, 3.8vw, 3.5rem)',
                                letterSpacing: '-0.025em',
                                color: '#111111',
                                whiteSpace: 'nowrap',
                            }}
                        >
                            Creative Editor
                        </span>
                    </div>

                    {/* Center Column: '=' locked at exact horizontal center */}
                    <span
                        style={{
                            fontFamily: "'Inter', sans-serif",
                            fontWeight: 700,
                            fontSize: isMobile ? 'clamp(0.95rem, 3.8vw, 1.32rem)' : 'clamp(1.95rem, 3.9vw, 3.6rem)',
                            color: '#cc1100',
                            lineHeight: 1,
                            textAlign: 'center',
                        }}
                    >
                        =
                    </span>

                    {/* Right Column: Left-aligned wheel hugging '=' */}
                    <div
                        style={{
                            position: 'relative',
                            height: `${itemHeight * 3}px`,
                            width: '100%',
                            overflow: 'hidden',
                            maskImage: 'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.45) 22%, black 42%, black 58%, rgba(0,0,0,0.45) 78%, transparent 100%)',
                            WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.45) 22%, black 42%, black 58%, rgba(0,0,0,0.45) 78%, transparent 100%)',
                        }}
                    >
                        <motion.div
                            style={{
                                position: 'relative',
                                top: `${itemHeight}px`,
                                y: trackY,
                                willChange: 'transform',
                            }}
                        >
                            {ROLES.map((role, index) => (
                                <WheelItem
                                    key={role}
                                    label={role}
                                    index={index}
                                    activeIndex={activeIndex}
                                    isMobile={isMobile}
                                    itemHeight={itemHeight}
                                />
                            ))}
                        </motion.div>
                    </div>
                </div>

                {/* Subtle bottom scroll prompt */}
                <motion.div
                    style={{
                        position: 'absolute',
                        bottom: isMobile ? '28px' : '36px',
                        fontFamily: "'Inter', sans-serif",
                        fontSize: '0.74rem',
                        fontWeight: 500,
                        letterSpacing: '0.08em',
                        textTransform: 'uppercase',
                        color: '#88888c',
                        opacity: hintOpacity,
                        pointerEvents: 'none',
                    }}
                >
                    Scroll to explore ↓
                </motion.div>
            </div>
        </section>
    );
};

export default CreativeRoleShowcase;
