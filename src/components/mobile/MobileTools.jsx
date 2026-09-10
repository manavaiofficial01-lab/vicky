import React from 'react';

/* ── Real Industry-Standard Logos with Calibrated Optical Scale Multipliers ── */
const logos = [
    {
        id: 'davinci',
        name: 'DaVinci Resolve',
        src: '/logos/davinci-resolve-app-icon-on-transparent-background-free-png.webp',
        scale: 1.08,
    },
    {
        id: 'aftereffects',
        name: 'Adobe After Effects',
        src: '/logos/after%20effects.webp',
        scale: 0.86,
    },
    {
        id: 'premiere',
        name: 'Adobe Premiere Pro',
        src: '/logos/adobe-premiere-pro-icon-free-png.webp',
        scale: 1.27,
    },
    {
        id: 'photoshop',
        name: 'Adobe Photoshop',
        src: '/logos/adobe-photoshop-logo-on-a-transparent-background-free-png.webp',
        scale: 1.04,
    },
    {
        id: 'illustrator',
        name: 'Adobe Illustrator',
        src: '/logos/adobe-illustrator-icon-free-png.webp',
        scale: 1.17,
    },
];

/* Quadrupled for seamless infinite loop */
const scrollerItems = [...logos, ...logos, ...logos, ...logos];

const MobileTools = () => {
    return (
        <section
            id="tools"
            style={{
                position: 'relative',
                width: '100%',
                padding: '48px 0 54px 0',
                background: '#ffffff',
                color: '#111111',
                overflow: 'hidden',
                textAlign: 'center',
            }}
        >
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');

                @keyframes mobileLogoMarquee {
                    0% {
                        transform: translateX(0);
                    }
                    100% {
                        transform: translateX(-50%);
                    }
                }

                .mobile-logo-scroller-track {
                    display: flex;
                    align-items: center;
                    gap: 28px;
                    width: max-content;
                    animation: mobileLogoMarquee 20s linear infinite;
                    will-change: transform;
                }
            `}</style>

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

            {/* Header Content */}
            <div data-aos="fade-up" style={{ position: 'relative', zIndex: 2, padding: '0 16px', marginBottom: '26px' }}>
                {/* Pill: — Platforms — */}
                <div
                    style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        padding: '4px 14px',
                        borderRadius: '100px',
                        background: 'rgba(0, 0, 0, 0.04)',
                        border: '1px solid rgba(0, 0, 0, 0.08)',
                        fontFamily: "'Inter', sans-serif",
                        fontSize: '0.72rem',
                        fontWeight: 500,
                        color: '#4b4b50',
                        marginBottom: '10px',
                    }}
                >
                    <span style={{ color: '#ea580c' }}>—</span>
                    <span>Platforms</span>
                    <span style={{ color: '#ea580c' }}>—</span>
                </div>

                {/* Main Heading */}
                <h2
                    style={{
                        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
                        fontWeight: 600,
                        fontSize: '1.8rem',
                        lineHeight: 1.15,
                        color: '#111111',
                        letterSpacing: '-0.02em',
                        margin: '0 0 10px 0',
                    }}
                >
                    Mastering Every Major<br />
                    Industry Editing Tool
                </h2>

                {/* Subtitle */}
                <p
                    style={{
                        fontFamily: "'Inter', sans-serif",
                        fontSize: '0.86rem',
                        color: '#55555a',
                        lineHeight: 1.5,
                        maxWidth: '340px',
                        margin: '0 auto',
                    }}
                >
                    Whatever software your team relies on, I master it. No delays, no friction — just great edits.
                </p>
            </div>

            {/* ── Centered Stage: Concentric Rings + Orange Glow + Scroller ── */}
            <div
                data-aos="fade-up"
                data-aos-delay="100"
                style={{
                    position: 'relative',
                    width: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    minHeight: '190px',
                }}
            >
                {/* ── Orange Radial Gradient Glow (Dead Center) ── */}
                <div
                    style={{
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)',
                        width: '320px',
                        height: '320px',
                        borderRadius: '50%',
                        background: 'radial-gradient(circle, rgba(234, 88, 12, 0.38) 0%, rgba(249, 115, 22, 0.18) 35%, rgba(251, 146, 60, 0.06) 58%, transparent 75%)',
                        filter: 'blur(30px)',
                        pointerEvents: 'none',
                        zIndex: 1,
                    }}
                />

                {/* ── Concentric Rings (Dead Center) ── */}
                <div
                    style={{
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)',
                        width: '210px',
                        height: '210px',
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
                        width: '340px',
                        height: '340px',
                        borderRadius: '50%',
                        border: '1px solid rgba(0, 0, 0, 0.05)',
                        pointerEvents: 'none',
                        zIndex: 1,
                    }}
                />

                {/* Horizontal Guide Axis Line */}
                <div
                    style={{
                        position: 'absolute',
                        top: '50%',
                        left: 0,
                        right: 0,
                        height: '1px',
                        background: 'linear-gradient(90deg, transparent 0%, rgba(0, 0, 0, 0.05) 15%, rgba(0, 0, 0, 0.12) 50%, rgba(0, 0, 0, 0.05) 85%, transparent 100%)',
                        pointerEvents: 'none',
                        zIndex: 2,
                    }}
                />

                {/* ── Horizontal Mask Scroller with Increased Left & Right Fade (Centered) ── */}
                <div
                    className="mobile-logo-scroller-container"
                    style={{
                        position: 'relative',
                        width: '100%',
                        zIndex: 10,
                        overflow: 'hidden',
                        padding: '24px 0',
                        /* Increased gradient mask from left and right */
                        maskImage: 'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.05) 8%, rgba(0,0,0,0.4) 20%, black 30%, black 70%, rgba(0,0,0,0.4) 80%, rgba(0,0,0,0.05) 92%, transparent 100%)',
                        WebkitMaskImage: 'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.05) 8%, rgba(0,0,0,0.4) 20%, black 30%, black 70%, rgba(0,0,0,0.4) 80%, rgba(0,0,0,0.05) 92%, transparent 100%)',
                    }}
                >
                    <div className="mobile-logo-scroller-track">
                        {scrollerItems.map((tool, idx) => (
                            <div
                                key={`${tool.id}-${idx}`}
                                style={{
                                    width: '80px',
                                    height: '80px',
                                    flexShrink: 0,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    filter: 'drop-shadow(0 10px 20px rgba(0, 0, 0, 0.15))',
                                    position: 'relative',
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
        </section>
    );
};

export default MobileTools;
