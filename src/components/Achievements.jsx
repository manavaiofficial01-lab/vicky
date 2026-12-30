import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { RotateCw, ArrowUpRight } from 'lucide-react';

const achievements = [
    {
        id: 'startup-to-mnc',
        tag: 'Milestone',
        title: 'Startup to MNC',
        subtitle: 'VDart · Trichy',
        date: '2025',
        description:
            'After 1.9 years at a startup, stepped into a global MNC environment at VDart — scaling creative craft and production standards.',
        image: '/Images/achievements/ach-1.jpg',
        tilt: -5.5,
        dropY: -18,
    },
    {
        id: 'every-project-impact',
        tag: 'Craft',
        title: 'Learn & Create Impact',
        subtitle: 'VDart · Editing Desk',
        date: '2025 – 2026',
        description:
            'Every project is an opportunity to learn, improve, and create impact — turning tight deadlines into sharp visual stories.',
        image: '/Images/achievements/ach-2.jpg',
        tilt: -1.8,
        dropY: 2,
    },
    {
        id: 'ceo-son-shoot',
        tag: 'Production',
        title: "CEO's Son Shoot",
        subtitle: 'On-Set Direction',
        date: '2026',
        description:
            "Trusted to independently handle and direct the CEO's son shoot — managing framing, lighting, audio, and on-set flow.",
        image: '/Images/achievements/ach-3.jpg',
        tilt: 1.8,
        dropY: 2,
    },
    {
        id: 'best-content-creator',
        tag: 'Recognition',
        title: 'Best Content Creator',
        subtitle: 'VDart · Team Honor',
        date: 'Sep 2026',
        description:
            'Recognized on the VDart floor as Best Content Creator for high-retention reels, motion design, and consistent creative output.',
        image: '/Images/achievements/ach-4.jpg',
        tilt: 5.5,
        dropY: -18,
    },
    {
        id: 'vdart-ots',
        tag: 'OTS Recognition',
        title: 'Proud to Get OTS',
        subtitle: 'VDart · OTS Card',
        date: '2026',
        description:
            'Proud to receive On-The-Spot (OTS) recognition at VDart — "Your efforts deserve recognition, and your excellence deserves celebration."',
        image: '/Images/achievements/ach-ots.jpg',
        postUrl: 'https://lnkd.in/p/dVxmRqQb',
        tilt: -5.5,
        dropY: -18,
    },
    {
        id: 'aim-media-house',
        tag: 'New Chapter',
        title: 'AIM Media House',
        subtitle: 'Creative Editor · AIM',
        date: 'Oct 2026',
        description:
            'Stepped into AIM Media House as Creative Editor — bringing fast-paced editing, motion craft, and storytelling to a new stage.',
        image: '/Images/achievements/ach-5.jpg',
        tilt: -1.8,
        dropY: 2,
    },
    {
        id: 'cypher-summit',
        tag: 'Event Coverage',
        title: 'Cypher AI Summit',
        subtitle: 'AIM · Expo Floor',
        date: 'Oct 2026',
        description:
            "On-ground creative coverage at IBM presents Cypher — India's Biggest AI Summit & Expo with AIM Media House.",
        image: '/Images/achievements/ach-6.jpg',
        tilt: 1.8,
        dropY: 2,
    },
    {
        id: 'live-editing-3-days',
        tag: 'Live Broadcast',
        title: 'Live Edit in 3 Days',
        subtitle: 'Cypher · Front Page',
        date: 'Oct 2026',
        description:
            'Went from new joinee to handling pro-level live broadcast editing on the Front Page green-screen floor within just 3 days.',
        image: '/Images/achievements/ach-7.jpg',
        tilt: 5.5,
        dropY: -18,
    },
];

const PolaroidFlipCard = ({ item, isMobile }) => {
    const [isFlipped, setIsFlipped] = useState(false);

    const restTransform = isMobile
        ? 'rotate(0deg) translateY(0px)'
        : `rotate(${item.tilt}deg) translateY(${item.dropY}px)`;
    const activeTransform = isMobile
        ? 'rotate(0deg) translateY(-4px)'
        : `rotate(0deg) translateY(${item.dropY - 8}px) scale(1.03)`;

    return (
        <div
            onMouseEnter={() => {
                if (!isMobile) setIsFlipped(true);
            }}
            onMouseLeave={() => {
                if (!isMobile) setIsFlipped(false);
            }}
            onClick={() => {
                if (isMobile) setIsFlipped((prev) => !prev);
            }}
            style={{
                position: 'relative',
                width: '100%',
                transform: isFlipped ? activeTransform : restTransform,
                transition: 'transform 0.45s cubic-bezier(0.16, 1, 0.3, 1)',
                zIndex: isFlipped ? 20 : 2,
                cursor: 'pointer',
            }}
        >
            {/* Hanging Clip / Pin Tab */}
            <div
                style={{
                    position: 'absolute',
                    top: '-18px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: '20px',
                    height: '32px',
                    borderRadius: '5px',
                    background: 'linear-gradient(180deg, #e01b0c 0%, #b30e00 100%)',
                    boxShadow: '0 4px 10px rgba(204, 17, 0, 0.3)',
                    zIndex: 10,
                    display: 'flex',
                    alignItems: 'flex-start',
                    justifyContent: 'center',
                    paddingTop: '6px',
                    pointerEvents: 'none',
                }}
            >
                <span
                    style={{
                        width: '6px',
                        height: '6px',
                        borderRadius: '50%',
                        background: '#ffffff',
                        boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.35)',
                    }}
                />
            </div>

            {/* 3D Flip Perspective Container */}
            <div
                style={{
                    perspective: '1200px',
                    width: '100%',
                    aspectRatio: '4 / 4.9',
                }}
            >
                <div
                    style={{
                        position: 'relative',
                        width: '100%',
                        height: '100%',
                        transformStyle: 'preserve-3d',
                        transition: 'transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)',
                        transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
                    }}
                >
                    {/* ── FRONT FACE: Polaroid Photo + Short Title ── */}
                    <div
                        style={{
                            position: 'absolute',
                            inset: 0,
                            backfaceVisibility: 'hidden',
                            WebkitBackfaceVisibility: 'hidden',
                            background: '#ffffff',
                            borderRadius: '20px',
                            padding: '10px 10px 14px',
                            border: '1px solid rgba(0, 0, 0, 0.08)',
                            boxShadow: '0 14px 32px -10px rgba(0, 0, 0, 0.12), 0 4px 10px rgba(0, 0, 0, 0.04)',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'space-between',
                        }}
                    >
                        <div
                            style={{
                                width: '100%',
                                flex: 1,
                                borderRadius: '14px',
                                overflow: 'hidden',
                                background: '#f2f2f5',
                                marginBottom: '10px',
                            }}
                        >
                            <img
                                src={item.image}
                                alt={item.title}
                                loading="lazy"
                                style={{
                                    width: '100%',
                                    height: '100%',
                                    objectFit: 'cover',
                                    objectPosition: 'center 25%',
                                    display: 'block',
                                }}
                            />
                        </div>

                        <div style={{ padding: '0 4px', textAlign: 'left' }}>
                            <div
                                style={{
                                    fontFamily: "'Inter', sans-serif",
                                    fontWeight: 600,
                                    fontSize: isMobile ? '0.95rem' : 'clamp(0.84rem, 1vw, 0.96rem)',
                                    color: '#111111',
                                    letterSpacing: '-0.015em',
                                    lineHeight: 1.2,
                                    marginBottom: '2px',
                                }}
                            >
                                {item.title}
                            </div>
                            <div
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                    fontFamily: "'Inter', sans-serif",
                                    fontSize: '0.72rem',
                                    color: '#6e6e73',
                                }}
                            >
                                <span>{item.subtitle}</span>
                                <RotateCw size={11} color="#cc1100" />
                            </div>
                        </div>
                    </div>

                    {/* ── BACK FACE: Description + Full Photo Trigger ── */}
                    <div
                        style={{
                            position: 'absolute',
                            inset: 0,
                            backfaceVisibility: 'hidden',
                            WebkitBackfaceVisibility: 'hidden',
                            transform: 'rotateY(180deg)',
                            background: 'linear-gradient(165deg, #161618 0%, #0d0d0f 100%)',
                            color: '#ffffff',
                            borderRadius: '20px',
                            padding: '22px 16px 16px',
                            border: '1px solid rgba(204, 17, 0, 0.45)',
                            boxShadow: '0 20px 44px -10px rgba(0, 0, 0, 0.28)',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'space-between',
                            textAlign: 'left',
                        }}
                    >
                        <div>
                            <div
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                    gap: '6px',
                                    marginBottom: '10px',
                                }}
                            >
                                <span
                                    style={{
                                        fontFamily: "'Inter', sans-serif",
                                        fontSize: '0.64rem',
                                        fontWeight: 600,
                                        textTransform: 'uppercase',
                                        letterSpacing: '0.06em',
                                        color: '#ff4d42',
                                        background: 'rgba(204, 17, 0, 0.16)',
                                        padding: '3px 9px',
                                        borderRadius: '100px',
                                    }}
                                >
                                    {item.tag}
                                </span>
                                <span
                                    style={{
                                        fontFamily: "'Inter', sans-serif",
                                        fontSize: '0.68rem',
                                        color: 'rgba(255, 255, 255, 0.55)',
                                    }}
                                >
                                    {item.date}
                                </span>
                            </div>

                            <h3
                                style={{
                                    fontFamily: "'Inter', sans-serif",
                                    fontWeight: 600,
                                    fontSize: isMobile ? '1.05rem' : '0.98rem',
                                    color: '#ffffff',
                                    margin: '0 0 8px 0',
                                    letterSpacing: '-0.015em',
                                    lineHeight: 1.25,
                                }}
                            >
                                {item.title}
                            </h3>

                            <p
                                style={{
                                    fontFamily: "'Inter', sans-serif",
                                    fontSize: isMobile ? '0.84rem' : '0.78rem',
                                    color: 'rgba(255, 255, 255, 0.8)',
                                    lineHeight: 1.5,
                                    margin: 0,
                                }}
                            >
                                {item.description}
                            </p>
                        </div>

                        <div
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                gap: '6px',
                                paddingTop: '10px',
                                borderTop: '1px solid rgba(255, 255, 255, 0.1)',
                            }}
                        >
                            <span
                                style={{
                                    fontFamily: "'Inter', sans-serif",
                                    fontSize: '0.68rem',
                                    color: 'rgba(255, 255, 255, 0.55)',
                                    whiteSpace: 'nowrap',
                                    overflow: 'hidden',
                                    textOverflow: 'ellipsis',
                                }}
                            >
                                {item.subtitle}
                            </span>

                            {item.postUrl && (
                                <a
                                    href={item.postUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={(e) => e.stopPropagation()}
                                    style={{
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        gap: '3px',
                                        fontFamily: "'Inter', sans-serif",
                                        fontSize: '0.68rem',
                                        fontWeight: 600,
                                        color: '#ffffff',
                                        background: '#cc1100',
                                        border: '1px solid rgba(255, 255, 255, 0.18)',
                                        borderRadius: '100px',
                                        padding: '4px 10px',
                                        textDecoration: 'none',
                                        flexShrink: 0,
                                    }}
                                >
                                    <span>Post</span>
                                    <ArrowUpRight size={11} />
                                </a>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const Achievements = ({ isMobile = false }) => {
    return (
        <section
            id="achievements"
            style={{
                position: 'relative',
                width: '100%',
                padding: isMobile ? '52px 16px 60px 16px' : 'clamp(80px, 8.5vw, 120px) 0 clamp(70px, 7vw, 100px)',
                background: 'linear-gradient(180deg, #ffffff 0%, #fffaf9 60%, #ffffff 100%)',
                borderTop: '1px solid rgba(0, 0, 0, 0.06)',
                color: '#111111',
                overflow: 'hidden',
            }}
        >
            {/* Header */}
            <div
                style={{
                    maxWidth: '1100px',
                    margin: '0 auto',
                    padding: isMobile ? '0 4px' : '0 clamp(20px, 5vw, 64px)',
                    textAlign: 'center',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                }}
            >
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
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
                    <span>Milestones &amp; Recognition</span>
                    <span style={{ color: '#ea580c' }}>—</span>
                </motion.div>

                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                    style={{
                        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
                        fontWeight: 600,
                        fontSize: isMobile ? 'clamp(2rem, 8.5vw, 2.7rem)' : 'clamp(2.2rem, 4.6vw, 3.8rem)',
                        lineHeight: 1.12,
                        letterSpacing: '-0.02em',
                        color: '#111111',
                        margin: '0 0 14px 0',
                    }}
                >
                    Moments That Defined<br />
                    The Creative Journey
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: 0.2 }}
                    style={{
                        fontFamily: "'Inter', sans-serif",
                        fontSize: isMobile ? '0.92rem' : 'clamp(0.95rem, 1.25vw, 1.05rem)',
                        color: '#55555a',
                        maxWidth: '580px',
                        lineHeight: 1.55,
                        margin: '0 auto',
                    }}
                >
                    {isMobile ? 'Tap any card to flip and read the story behind the moment.' : 'Hover any pinned card to flip and read the story behind the moment.'}
                </motion.p>
            </div>

            {/* Hanging Polaroids Stage */}
            {isMobile ? (
                <div
                    style={{
                        position: 'relative',
                        maxWidth: '320px',
                        margin: '36px auto 0',
                        display: 'grid',
                        gridTemplateColumns: '1fr',
                        gap: '28px',
                    }}
                >
                    {achievements.map((item) => (
                        <PolaroidFlipCard
                            key={item.id}
                            item={item}
                            isMobile={isMobile}
                        />
                    ))}
                </div>
            ) : (
                <div
                    style={{
                        maxWidth: '1240px',
                        margin: 'clamp(42px, 5vw, 68px) auto 0',
                        padding: '0 clamp(16px, 3vw, 36px)',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 'clamp(44px, 5vw, 68px)',
                    }}
                >
                    {[
                        { items: achievements.slice(0, 4), cols: 4, maxW: '1160px' },
                        { items: achievements.slice(4, 8), cols: 4, maxW: '1160px' },
                    ].map((row, rowIdx) => (
                        <div
                            key={rowIdx}
                            style={{
                                position: 'relative',
                                width: '100%',
                                maxWidth: row.maxW,
                                margin: '0 auto',
                                padding: '28px 0 12px',
                            }}
                        >
                            {/* Curved Clothesline String */}
                            <svg
                                viewBox="0 0 1200 120"
                                preserveAspectRatio="none"
                                aria-hidden="true"
                                style={{
                                    position: 'absolute',
                                    top: '-6px',
                                    left: 0,
                                    width: '100%',
                                    height: '110px',
                                    pointerEvents: 'none',
                                    zIndex: 1,
                                }}
                            >
                                <path
                                    d="M -20,10 Q 600,98 1220,10"
                                    fill="none"
                                    stroke="rgba(0, 0, 0, 0.16)"
                                    strokeWidth="2"
                                />
                            </svg>

                            <div
                                style={{
                                    position: 'relative',
                                    zIndex: 2,
                                    display: 'grid',
                                    gridTemplateColumns: `repeat(${row.cols}, minmax(0, 1fr))`,
                                    gap: 'clamp(18px, 2vw, 28px)',
                                    alignItems: 'start',
                                }}
                            >
                                {row.items.map((item) => (
                                    <PolaroidFlipCard
                                        key={item.id}
                                        item={item}
                                        isMobile={isMobile}
                                    />
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            )}

        </section>
    );
};

export default Achievements;
