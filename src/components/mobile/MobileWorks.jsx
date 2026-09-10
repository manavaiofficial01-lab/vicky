import React, { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, Volume2, VolumeX, X, LayoutGrid, Sparkles, Film, Smartphone, ArrowUpRight } from 'lucide-react';
import AOS from 'aos';

/* ── 3 Landscape SAAS Explainer Videos (16:9 Widescreen) ── */
const saasVideos = [
    {
        id: 'saas-1',
        title: 'SAAS Explainer 01',
        category: 'SAAS Explainer',
        aspect: '16/9',
        src: 'https://firebasestorage.googleapis.com/v0/b/manavai-2adb5.firebasestorage.app/o/Vicky-Portfolio%2FSAAS%20-%201.mp4?alt=media&token=17ecfab8-1ed0-4b5c-b13b-c75d94b7b7ac',
    },
    {
        id: 'saas-2',
        title: 'SAAS Explainer 02',
        category: 'SAAS Explainer',
        aspect: '16/9',
        src: 'https://firebasestorage.googleapis.com/v0/b/manavai-2adb5.firebasestorage.app/o/Vicky-Portfolio%2FSAAS%20-%202.mp4?alt=media&token=d60ff6d9-26b4-4b52-b54b-a0a46f01979c',
    },
    {
        id: 'saas-3',
        title: 'SAAS Explainer 03',
        category: 'SAAS Explainer',
        aspect: '16/9',
        src: 'https://firebasestorage.googleapis.com/v0/b/manavai-2adb5.firebasestorage.app/o/Vicky-Portfolio%2FSAAS%20-%203.mp4?alt=media&token=0d29d698-64d1-4f58-8713-3354b60eecb6',
    },
];

/* ── 10 Vertical Videos (9:16 Social Reels & Motion Graphics) ── */
const verticalVideos = [
    {
        id: 'reels-1',
        title: 'Social Reel 01',
        category: 'Social Reel',
        aspect: '9/16',
        src: 'https://firebasestorage.googleapis.com/v0/b/manavai-2adb5.firebasestorage.app/o/Vicky-Portfolio%2FREELS%201.mp4?alt=media&token=45c2ea71-955b-48e3-b3b7-a801d752432a',
    },
    {
        id: 'mg-2',
        title: 'Motion Graphic 02',
        category: 'Motion Graphic',
        aspect: '9/16',
        src: 'https://firebasestorage.googleapis.com/v0/b/manavai-2adb5.firebasestorage.app/o/Vicky-Portfolio%2FMG%202.mp4?alt=media&token=21f2e8ea-85bc-425c-8d41-6663c590fc87',
    },
    {
        id: 'reels-4',
        title: 'Social Reel 04',
        category: 'Social Reel',
        aspect: '9/16',
        src: 'https://firebasestorage.googleapis.com/v0/b/manavai-2adb5.firebasestorage.app/o/Vicky-Portfolio%2FREELS%204.mp4?alt=media&token=1eb61aae-7355-4e5e-82dd-538141b63109',
    },
    {
        id: 'mg-1',
        title: 'Motion Graphic 01',
        category: 'Motion Graphic',
        aspect: '9/16',
        src: 'https://firebasestorage.googleapis.com/v0/b/manavai-2adb5.firebasestorage.app/o/Vicky-Portfolio%2FMG%201.mp4?alt=media&token=a5e4cb34-d080-47fd-a191-672458891b8b',
    },
    {
        id: 'reels-6',
        title: 'Social Reel 06',
        category: 'Social Reel',
        aspect: '9/16',
        src: 'https://firebasestorage.googleapis.com/v0/b/manavai-2adb5.firebasestorage.app/o/Vicky-Portfolio%2FREELS%206.mp4?alt=media&token=ee6eb3c3-8980-4b9b-8f5d-4a9484e16605',
    },
    {
        id: 'mg-4',
        title: 'Motion Graphic 04',
        category: 'Motion Graphic',
        aspect: '9/16',
        src: 'https://firebasestorage.googleapis.com/v0/b/manavai-2adb5.firebasestorage.app/o/Vicky-Portfolio%2FMG%204.mp4?alt=media&token=c56aa431-c242-4cbb-bb84-7150cdb8ebe0',
    },
    {
        id: 'reels-2',
        title: 'Social Reel 02',
        category: 'Social Reel',
        aspect: '9/16',
        src: 'https://firebasestorage.googleapis.com/v0/b/manavai-2adb5.firebasestorage.app/o/Vicky-Portfolio%2FREELS%202.mp4?alt=media&token=82e71ba0-7ed2-47ff-aa3a-a885e35d3de3',
    },
    {
        id: 'mg-3',
        title: 'Motion Graphic 03',
        category: 'Motion Graphic',
        aspect: '9/16',
        src: 'https://firebasestorage.googleapis.com/v0/b/manavai-2adb5.firebasestorage.app/o/Vicky-Portfolio%2FMG%203.mp4?alt=media&token=ecaf28cb-3e97-4d76-8ac1-ef3bf13ca502',
    },
    {
        id: 'reels-5',
        title: 'Social Reel 05',
        category: 'Social Reel',
        aspect: '9/16',
        src: 'https://firebasestorage.googleapis.com/v0/b/manavai-2adb5.firebasestorage.app/o/Vicky-Portfolio%2FREELS%205.mp4?alt=media&token=6d277d55-dead-47bc-8622-4dd2725be26a',
    },
    {
        id: 'reels-3',
        title: 'Social Reel 03',
        category: 'Social Reel',
        aspect: '9/16',
        src: 'https://firebasestorage.googleapis.com/v0/b/manavai-2adb5.firebasestorage.app/o/Vicky-Portfolio%2FREELS%203.mp4?alt=media&token=ed4aac5f-95be-4b44-98a9-14cdabf551e9',
    },
];

const allProjectsList = [...saasVideos, ...verticalVideos];

/* ── Mobile 16:9 Video Card ── */
const MobileLandscapeCard = ({ video, onSelect }) => {
    const videoRef = useRef(null);

    useEffect(() => {
        if (videoRef.current) {
            videoRef.current.play().catch(() => {});
        }
    }, []);

    return (
        <div
            onClick={() => onSelect(video)}
            style={{
                width: '100%',
                aspectRatio: '16/9',
                borderRadius: '18px',
                overflow: 'hidden',
                position: 'relative',
                background: '#0a0a0a',
                border: '1px solid rgba(0, 0, 0, 0.08)',
                boxShadow: '0 8px 24px -4px rgba(0, 0, 0, 0.1)',
                cursor: 'pointer',
            }}
        >
            <video
                ref={videoRef}
                src={video.src}
                muted
                loop
                playsInline
                preload="metadata"
                style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    display: 'block',
                }}
            />

            {/* Gradient Overlay */}
            <div
                style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(to top, rgba(0, 0, 0, 0.75) 0%, rgba(0, 0, 0, 0) 50%, rgba(0, 0, 0, 0.4) 100%)',
                    pointerEvents: 'none',
                }}
            />

            {/* Play Icon Pill */}
            <div
                style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    width: '44px',
                    height: '44px',
                    borderRadius: '50%',
                    background: 'rgba(255, 255, 255, 0.9)',
                    backdropFilter: 'blur(8px)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 6px 18px rgba(0, 0, 0, 0.25)',
                }}
            >
                <Play size={18} fill="#111111" color="#111111" style={{ marginLeft: '2px' }} />
            </div>

            {/* Bottom Title Info */}
            <div
                style={{
                    position: 'absolute',
                    bottom: '12px',
                    left: '14px',
                    right: '14px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                }}
            >
                <div>
                    <h3
                        style={{
                            fontFamily: "'Inter', sans-serif",
                            fontWeight: 600,
                            fontSize: '0.95rem',
                            color: '#ffffff',
                            margin: 0,
                            letterSpacing: '-0.015em',
                        }}
                    >
                        {video.title}
                    </h3>
                </div>
                <span
                    style={{
                        fontFamily: "'Inter', sans-serif",
                        fontSize: '0.7rem',
                        color: 'rgba(255, 255, 255, 0.85)',
                        fontWeight: 500,
                    }}
                >
                    Tap to view
                </span>
            </div>
        </div>
    );
};

/* ── Mobile 9:16 Vertical Card ── */
const MobileVerticalCard = ({ video, onSelect }) => {
    const videoRef = useRef(null);

    useEffect(() => {
        if (videoRef.current) {
            videoRef.current.play().catch(() => {});
        }
    }, []);

    return (
        <div
            onClick={() => onSelect(video)}
            style={{
                width: '100%',
                aspectRatio: '9/16',
                borderRadius: '16px',
                overflow: 'hidden',
                position: 'relative',
                background: '#0a0a0a',
                border: '1px solid rgba(0, 0, 0, 0.08)',
                boxShadow: '0 6px 18px -4px rgba(0, 0, 0, 0.1)',
                cursor: 'pointer',
            }}
        >
            <video
                ref={videoRef}
                src={video.src}
                muted
                loop
                playsInline
                preload="metadata"
                style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    display: 'block',
                }}
            />

            {/* Gradient Overlay */}
            <div
                style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(to top, rgba(0, 0, 0, 0.75) 0%, rgba(0, 0, 0, 0) 45%, rgba(0, 0, 0, 0.3) 100%)',
                    pointerEvents: 'none',
                }}
            />

            {/* Top Category Badge */}
            <div
                style={{
                    position: 'absolute',
                    top: '8px',
                    left: '8px',
                    padding: '3px 8px',
                    borderRadius: '100px',
                    background: 'rgba(255, 255, 255, 0.92)',
                    backdropFilter: 'blur(8px)',
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '0.58rem',
                    fontWeight: 500,
                    color: video.category === 'Motion Graphic' ? '#0066cc' : '#cc1100',
                    letterSpacing: '0.04em',
                }}
            >
                {video.category === 'Motion Graphic' ? 'Motion' : 'Reel'}
            </div>

            {/* Play Button Icon */}
            <div
                style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    background: 'rgba(255, 255, 255, 0.88)',
                    backdropFilter: 'blur(8px)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 4px 14px rgba(0, 0, 0, 0.3)',
                }}
            >
                <Play size={14} fill="#111111" color="#111111" style={{ marginLeft: '2px' }} />
            </div>

            {/* Bottom Title */}
            <div
                style={{
                    position: 'absolute',
                    bottom: '10px',
                    left: '10px',
                    right: '10px',
                }}
            >
                <div
                    style={{
                        fontFamily: "'Inter', sans-serif",
                        fontWeight: 600,
                        fontSize: '0.78rem',
                        color: '#ffffff',
                        lineHeight: 1.2,
                        textShadow: '0 1px 4px rgba(0, 0, 0, 0.6)',
                    }}
                >
                    {video.title}
                </div>
            </div>
        </div>
    );
};

/* ── Mobile Full-Screen Video Lightbox Modal ── */
const MobileVideoModal = ({ video, onClose }) => {
    const videoRef = useRef(null);
    const [isPlaying, setIsPlaying] = useState(true);
    const [isMuted, setIsMuted] = useState(false);

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [onClose]);

    const togglePlay = () => {
        if (videoRef.current) {
            if (isPlaying) {
                videoRef.current.pause();
                setIsPlaying(false);
            } else {
                videoRef.current.play();
                setIsPlaying(true);
            }
        }
    };

    const toggleMute = (e) => {
        e.stopPropagation();
        if (videoRef.current) {
            videoRef.current.muted = !isMuted;
            setIsMuted(!isMuted);
        }
    };

    const isVertical = video.aspect === '9/16';

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            style={{
                position: 'fixed',
                inset: 0,
                zIndex: 100000,
                background: 'rgba(0, 0, 0, 0.95)',
                backdropFilter: 'blur(20px)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                padding: '16px',
            }}
            onClick={onClose}
        >
            {/* Top Bar with title & close button */}
            <div
                style={{
                    position: 'absolute',
                    top: '16px',
                    left: '16px',
                    right: '16px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    zIndex: 10,
                }}
                onClick={(e) => e.stopPropagation()}
            >
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <span style={{ color: '#cc1100', fontSize: '0.68rem', fontWeight: 500, textTransform: 'uppercase', fontFamily: "'Inter', sans-serif" }}>
                        {video.category}
                    </span>
                    <span style={{ color: '#ffffff', fontSize: '0.95rem', fontWeight: 600, fontFamily: "'Inter', sans-serif" }}>
                        {video.title}
                    </span>
                </div>

                <button
                    onClick={onClose}
                    style={{
                        width: '42px',
                        height: '42px',
                        borderRadius: '50%',
                        background: 'rgba(255, 255, 255, 0.2)',
                        border: '1px solid rgba(255, 255, 255, 0.3)',
                        color: '#ffffff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                    }}
                    aria-label="Close video"
                >
                    <X size={22} />
                </button>
            </div>

            {/* Video Player Container */}
            <div
                onClick={(e) => {
                    e.stopPropagation();
                    togglePlay();
                }}
                style={{
                    position: 'relative',
                    width: isVertical ? 'auto' : '100%',
                    maxWidth: isVertical ? 'min(82vw, 360px)' : '100%',
                    height: isVertical ? 'min(76vh, 620px)' : 'auto',
                    aspectRatio: isVertical ? '9/16' : '16/9',
                    borderRadius: '20px',
                    overflow: 'hidden',
                    boxShadow: '0 20px 50px rgba(0, 0, 0, 0.6)',
                    background: '#000000',
                }}
            >
                <video
                    ref={videoRef}
                    src={video.src}
                    autoPlay
                    loop
                    playsInline
                    style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'contain',
                        display: 'block',
                    }}
                />

                {/* Center Pause/Play Indicator on toggle */}
                {!isPlaying && (
                    <div
                        style={{
                            position: 'absolute',
                            inset: 0,
                            background: 'rgba(0, 0, 0, 0.4)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                        }}
                    >
                        <div
                            style={{
                                width: '56px',
                                height: '56px',
                                borderRadius: '50%',
                                background: 'rgba(255, 255, 255, 0.95)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                            }}
                        >
                            <Play size={24} fill="#111111" color="#111111" style={{ marginLeft: '3px' }} />
                        </div>
                    </div>
                )}
            </div>

            {/* Bottom Controls Bar */}
            <div
                onClick={(e) => e.stopPropagation()}
                style={{
                    position: 'absolute',
                    bottom: '20px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '8px 16px',
                    borderRadius: '100px',
                    background: 'rgba(255, 255, 255, 0.15)',
                    backdropFilter: 'blur(16px)',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    zIndex: 10,
                }}
            >
                <button
                    onClick={togglePlay}
                    style={{
                        background: 'none',
                        border: 'none',
                        color: '#ffffff',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        fontFamily: "'Inter', sans-serif",
                        fontSize: '0.8rem',
                        fontWeight: 500,
                        cursor: 'pointer',
                    }}
                >
                    {isPlaying ? <Pause size={18} /> : <Play size={18} />}
                    <span>{isPlaying ? 'Pause' : 'Play'}</span>
                </button>

                <div style={{ width: '1px', height: '16px', background: 'rgba(255, 255, 255, 0.3)' }} />

                <button
                    onClick={toggleMute}
                    style={{
                        background: 'none',
                        border: 'none',
                        color: '#ffffff',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        fontFamily: "'Inter', sans-serif",
                        fontSize: '0.8rem',
                        fontWeight: 500,
                        cursor: 'pointer',
                    }}
                >
                    {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
                    <span>{isMuted ? 'Muted' : 'Sound'}</span>
                </button>
            </div>
        </motion.div>
    );
};

/* ── Mobile "View All Projects" Modal Sheet ── */
const MobileAllProjectsModal = ({ isOpen, onClose, onSelectVideo }) => {
    const [activeTab, setActiveTab] = useState('all');

    if (!isOpen) return null;

    const filtered =
        activeTab === 'all'
            ? allProjectsList
            : activeTab === 'saas'
            ? saasVideos
            : verticalVideos;

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
                position: 'fixed',
                inset: 0,
                zIndex: 99999,
                background: 'rgba(0, 0, 0, 0.65)',
                backdropFilter: 'blur(12px)',
                WebkitBackdropFilter: 'blur(12px)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-end',
            }}
            onClick={onClose}
        >
            <motion.div
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                exit={{ y: '100%' }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                onClick={(e) => e.stopPropagation()}
                style={{
                    width: '100%',
                    height: '90vh',
                    background: '#ffffff',
                    borderRadius: '28px 28px 0 0',
                    display: 'flex',
                    flexDirection: 'column',
                    overflow: 'hidden',
                    boxShadow: '0 -20px 60px rgba(0, 0, 0, 0.25)',
                }}
            >
                {/* Drag Handle & Header */}
                <div
                    style={{
                        padding: '16px 20px',
                        borderBottom: '1px solid rgba(0, 0, 0, 0.08)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        background: 'rgba(255, 255, 255, 0.95)',
                        backdropFilter: 'blur(20px)',
                    }}
                >
                    <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <h3
                                style={{
                                    fontFamily: "'Inter', sans-serif",
                                    fontWeight: 600,
                                    fontSize: '1.25rem',
                                    color: '#111111',
                                    margin: 0,
                                    letterSpacing: '-0.02em',
                                }}
                            >
                                All Video Projects
                            </h3>
                        </div>
                        <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '0.72rem', color: '#66666a' }}>
                            Tap any project to play video
                        </span>
                    </div>

                    <button
                        onClick={onClose}
                        style={{
                            width: '38px',
                            height: '38px',
                            borderRadius: '50%',
                            background: '#f2f2f4',
                            border: '1px solid rgba(0, 0, 0, 0.06)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: '#111111',
                            cursor: 'pointer',
                        }}
                        aria-label="Close modal"
                    >
                        <X size={18} />
                    </button>
                </div>

                {/* Sub Tab Switcher */}
                <div
                    style={{
                        display: 'flex',
                        gap: '6px',
                        padding: '10px 16px',
                        background: '#fafafa',
                        borderBottom: '1px solid rgba(0, 0, 0, 0.06)',
                    }}
                >
                    {[
                        { id: 'all', label: 'All' },
                        { id: 'saas', label: 'SAAS Explainer' },
                        { id: 'vertical', label: 'Reels & Motion' },
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            style={{
                                flex: 1,
                                padding: '8px 10px',
                                borderRadius: '100px',
                                background: activeTab === tab.id ? '#111111' : '#ffffff',
                                color: activeTab === tab.id ? '#ffffff' : '#555558',
                                border: '1px solid rgba(0, 0, 0, 0.08)',
                                fontFamily: "'Inter', sans-serif",
                                fontSize: '0.74rem',
                                fontWeight: 500,
                                cursor: 'pointer',
                                transition: 'all 0.2s ease',
                            }}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>

                {/* Scrollable Project Cards Container */}
                <div
                    style={{
                        flex: 1,
                        overflowY: 'auto',
                        padding: '16px',
                        WebkitOverflowScrolling: 'touch',
                    }}
                >
                    {/* SAAS Section if all or saas selected */}
                    {(activeTab === 'all' || activeTab === 'saas') && (
                        <div style={{ marginBottom: '24px' }}>
                            <div
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '6px',
                                    fontFamily: "'Inter', sans-serif",
                                    fontWeight: 600,
                                    fontSize: '0.78rem',
                                    color: '#88888c',
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.05em',
                                    marginBottom: '12px',
                                }}
                            >
                                <Film size={14} color="#cc1100" />
                                <span>SAAS Explainers</span>
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                                {saasVideos.map((video) => (
                                    <MobileLandscapeCard
                                        key={video.id}
                                        video={video}
                                        onSelect={(v) => {
                                            onClose();
                                            onSelectVideo(v);
                                        }}
                                    />
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Vertical Section if all or vertical selected */}
                    {(activeTab === 'all' || activeTab === 'vertical') && (
                        <div>
                            <div
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '6px',
                                    fontFamily: "'Inter', sans-serif",
                                    fontWeight: 600,
                                    fontSize: '0.78rem',
                                    color: '#88888c',
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.05em',
                                    marginBottom: '12px',
                                }}
                            >
                                <Smartphone size={14} color="#cc1100" />
                                <span>Reels & Motion</span>
                            </div>

                            <div
                                style={{
                                    display: 'grid',
                                    gridTemplateColumns: 'repeat(2, 1fr)',
                                    gap: '12px',
                                }}
                            >
                                {verticalVideos.map((video) => (
                                    <MobileVerticalCard
                                        key={video.id}
                                        video={video}
                                        onSelect={(v) => {
                                            onClose();
                                            onSelectVideo(v);
                                        }}
                                    />
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </motion.div>
        </motion.div>
    );
};

/* ── Main Mobile Works Component ── */
const MobileWorks = () => {
    const [activeFilter, setActiveFilter] = useState('all');
    const [selectedVideo, setSelectedVideo] = useState(null);
    const [allProjectsOpen, setAllProjectsOpen] = useState(false);

    // Synchronize modal-open class with document.body so navbar hides automatically
    useEffect(() => {
        const isAnyModalOpen = selectedVideo !== null || allProjectsOpen;
        if (isAnyModalOpen) {
            document.body.classList.add('modal-open');
        } else {
            document.body.classList.remove('modal-open');
        }
        return () => {
            document.body.classList.remove('modal-open');
        };
    }, [selectedVideo, allProjectsOpen]);

    // Refresh AOS animations on filter change
    useEffect(() => {
        AOS.refresh();
    }, [activeFilter]);

    // Filter projects for the main view
    const featuredSaas = saasVideos.slice(0, 2);
    const featuredVertical = verticalVideos.slice(0, 6);

    return (
        <section
            id="works"
            style={{
                position: 'relative',
                width: '100%',
                padding: '48px 16px 60px 16px',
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

            <div style={{ position: 'relative', zIndex: 1 }}>
                {/* Header */}
                <div data-aos="fade-up" style={{ marginBottom: '24px' }}>
                    <div
                        style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '6px',
                            padding: '4px 12px',
                            borderRadius: '100px',
                            background: 'rgba(204, 17, 0, 0.07)',
                            border: '1px solid rgba(204, 17, 0, 0.18)',
                            color: '#cc1100',
                            fontFamily: "'Inter', sans-serif",
                            fontSize: '0.68rem',
                            fontWeight: 500,
                            letterSpacing: '0.06em',
                            textTransform: 'uppercase',
                            marginBottom: '10px',
                        }}
                    >
                        <Sparkles size={12} />
                        <span>Featured Projects</span>
                    </div>

                    <h2
                        style={{
                            fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
                            fontWeight: 600,
                            fontSize: '1.9rem',
                            lineHeight: 1.15,
                            color: '#111111',
                            letterSpacing: '-0.02em',
                            margin: '0 0 10px 0',
                        }}
                    >
                        Selected <span style={{ color: '#cc1100' }}>Works</span>
                    </h2>

                    <p
                        style={{
                            fontFamily: "'Inter', sans-serif",
                            fontSize: '0.9rem',
                            color: '#555558',
                            lineHeight: 1.55,
                            margin: 0,
                        }}
                    >
                        Curated collection of SAAS promo videos, high-converting social reels, and 3D motion assets.
                    </p>
                </div>

                {/* Filter Selector Tabs */}
                <div
                    data-aos="fade-up"
                    data-aos-delay="60"
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        overflowX: 'auto',
                        paddingBottom: '12px',
                        marginBottom: '20px',
                        scrollbarWidth: 'none',
                    }}
                >
                    {[
                        { id: 'all', label: 'All Featured' },
                        { id: 'saas', label: 'SAAS Explainer' },
                        { id: 'reels', label: 'Reels & Motion' },
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveFilter(tab.id)}
                            style={{
                                padding: '8px 16px',
                                borderRadius: '100px',
                                background: activeFilter === tab.id ? '#111111' : '#f2f2f4',
                                color: activeFilter === tab.id ? '#ffffff' : '#555558',
                                border: '1px solid rgba(0, 0, 0, 0.06)',
                                fontFamily: "'Inter', sans-serif",
                                fontSize: '0.78rem',
                                fontWeight: 500,
                                whiteSpace: 'nowrap',
                                cursor: 'pointer',
                                transition: 'all 0.2s ease',
                            }}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>

                {/* Works Display */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                    {/* SAAS Section */}
                    {(activeFilter === 'all' || activeFilter === 'saas') && (
                        <div>
                            <div
                                data-aos="fade-up"
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                    marginBottom: '12px',
                                }}
                            >
                                <span
                                    style={{
                                        fontFamily: "'Inter', sans-serif",
                                        fontWeight: 600,
                                        fontSize: '0.76rem',
                                        textTransform: 'uppercase',
                                        letterSpacing: '0.05em',
                                        color: '#88888c',
                                    }}
                                >
                                    SAAS Explainer Videos
                                </span>
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                                {(activeFilter === 'saas' ? saasVideos : featuredSaas).map((video, idx) => (
                                    <div key={video.id} data-aos="fade-up" data-aos-delay={idx * 60}>
                                        <MobileLandscapeCard
                                            video={video}
                                            onSelect={setSelectedVideo}
                                        />
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Vertical Reels Section */}
                    {(activeFilter === 'all' || activeFilter === 'reels') && (
                        <div>
                            <div
                                data-aos="fade-up"
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                    marginBottom: '12px',
                                }}
                            >
                                <span
                                    style={{
                                        fontFamily: "'Inter', sans-serif",
                                        fontWeight: 600,
                                        fontSize: '0.76rem',
                                        textTransform: 'uppercase',
                                        letterSpacing: '0.05em',
                                        color: '#88888c',
                                    }}
                                >
                                    Social Reels & Motion
                                </span>
                            </div>

                            <div
                                style={{
                                    display: 'grid',
                                    gridTemplateColumns: 'repeat(2, 1fr)',
                                    gap: '10px',
                                }}
                            >
                                {(activeFilter === 'reels' ? verticalVideos : featuredVertical).map((video, idx) => (
                                    <div key={video.id} data-aos="fade-up" data-aos-delay={(idx % 2) * 80}>
                                        <MobileVerticalCard
                                            video={video}
                                            onSelect={setSelectedVideo}
                                        />
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                {/* "View All Projects" Trigger Button */}
                <div data-aos="fade-up" data-aos-delay="60" style={{ marginTop: '28px', textAlign: 'center' }}>
                    <button
                        onClick={() => setAllProjectsOpen(true)}
                        style={{
                            width: '100%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '10px',
                            padding: '16px 20px',
                            borderRadius: '16px',
                            background: '#111111',
                            color: '#ffffff',
                            fontFamily: "'Inter', sans-serif",
                            fontWeight: 600,
                            fontSize: '0.92rem',
                            cursor: 'pointer',
                            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.15)',
                            letterSpacing: '0.01em',
                        }}
                    >
                        <LayoutGrid size={18} />
                        <span>View All Projects</span>
                        <ArrowUpRight size={16} />
                    </button>
                </div>
            </div>

            {/* Lightbox Video Player Modal */}
            <AnimatePresence>
                {selectedVideo && (
                    <MobileVideoModal
                        video={selectedVideo}
                        onClose={() => setSelectedVideo(null)}
                    />
                )}
            </AnimatePresence>

            {/* Full Projects Bottom Sheet Modal */}
            <AnimatePresence>
                {allProjectsOpen && (
                    <MobileAllProjectsModal
                        isOpen={allProjectsOpen}
                        onClose={() => setAllProjectsOpen(false)}
                        onSelectVideo={(v) => {
                            setAllProjectsOpen(false);
                            setSelectedVideo(v);
                        }}
                    />
                )}
            </AnimatePresence>
        </section>
    );
};

export default MobileWorks;
