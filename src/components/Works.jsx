import React, { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, Volume2, VolumeX, X, ChevronLeft, ChevronRight, Monitor, Smartphone, LayoutGrid, ArrowUpRight, Sparkles } from 'lucide-react';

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

/* ── 16:9 Landscape Card Component (SAAS Explainers) ── */
const LandscapeCard = ({ video, onSelect }) => {
    const videoRef = useRef(null);
    const [isHovered, setIsHovered] = useState(false);

    useEffect(() => {
        if (videoRef.current) {
            videoRef.current.play().catch(() => {});
        }
    }, []);

    return (
        <div
            className="landscape-card"
            onClick={() => onSelect(video)}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            style={{
                width: '100%',
                aspectRatio: '16/9',
                borderRadius: '22px',
                overflow: 'hidden',
                position: 'relative',
                background: '#0d0d0d',
                border: isHovered
                    ? '1.5px solid #cc1100'
                    : '1px solid rgba(0, 0, 0, 0.08)',
                cursor: 'pointer',
                transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.4s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.4s ease',
                transform: isHovered ? 'translateY(-8px) scale(1.015)' : 'translateY(0) scale(1)',
                boxShadow: isHovered
                    ? '0 24px 50px -12px rgba(0, 0, 0, 0.2), 0 0 0 2px #cc1100'
                    : '0 14px 34px -10px rgba(0, 0, 0, 0.12), 0 4px 12px rgba(0, 0, 0, 0.04)',
            }}
        >
            {/* Background looping video */}
            <video
                ref={videoRef}
                src={video.src}
                autoPlay
                playsInline
                muted
                loop
                preload="metadata"
                style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    display: 'block',
                    filter: isHovered ? 'brightness(1.06)' : 'brightness(0.97)',
                    transition: 'filter 0.3s ease',
                }}
            />

            {/* Center Play Button on Hover */}
            <div
                style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    zIndex: 3,
                    pointerEvents: 'none',
                    width: '58px',
                    height: '58px',
                    borderRadius: '50%',
                    background: 'rgba(0, 0, 0, 0.72)',
                    backdropFilter: 'blur(12px)',
                    border: '1px solid rgba(255, 255, 255, 0.35)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    opacity: isHovered ? 1 : 0,
                    transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                    boxShadow: '0 0 30px rgba(204, 17, 0, 0.65)',
                }}
            >
                <Play size={24} fill="#ffffff" color="#ffffff" style={{ marginLeft: '3px' }} />
            </div>

            {/* Bottom Glass Title Bar */}
            <div
                style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    padding: '24px 16px 14px',
                    background: 'linear-gradient(180deg, transparent 0%, rgba(0, 0, 0, 0.75) 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    zIndex: 3,
                    pointerEvents: 'none',
                }}
            >
                <div
                    style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '7px',
                        background: 'rgba(0, 0, 0, 0.65)',
                        backdropFilter: 'blur(10px)',
                        border: '1px solid rgba(255, 255, 255, 0.16)',
                        borderRadius: '100px',
                        padding: '5px 12px',
                    }}
                >
                    <span
                        style={{
                            width: '6px',
                            height: '6px',
                            borderRadius: '50%',
                            background: '#ff3333',
                            boxShadow: '0 0 8px #ff3333',
                        }}
                    />
                    <span
                        style={{
                            fontFamily: "'Inter', sans-serif",
                            fontSize: '0.78rem',
                            fontWeight: 600,
                            color: '#ffffff',
                            letterSpacing: '0.01em',
                        }}
                    >
                        {video.title}
                    </span>
                </div>

                <div
                    style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '5px',
                        background: '#cc1100',
                        borderRadius: '100px',
                        padding: '4px 12px',
                        color: '#ffffff',
                        fontSize: '0.72rem',
                        fontFamily: "'Inter', sans-serif",
                        fontWeight: 600,
                        opacity: isHovered ? 1 : 0,
                        transform: isHovered ? 'translateX(0)' : 'translateX(6px)',
                        transition: 'all 0.25s ease',
                        boxShadow: '0 2px 8px rgba(204, 17, 0, 0.4)',
                    }}
                >
                    <Play size={11} fill="#fff" />
                    <span>Play</span>
                </div>
            </div>
        </div>
    );
};

/* ── 9:16 Vertical Card Component (Reels & Motion Graphics) ── */
const VerticalCard = ({ video, onSelect }) => {
    const videoRef = useRef(null);
    const [isHovered, setIsHovered] = useState(false);

    useEffect(() => {
        if (videoRef.current) {
            videoRef.current.play().catch(() => {});
        }
    }, []);

    return (
        <div
            className="marquee-card"
            onClick={() => onSelect(video)}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            style={{
                flex: '0 0 auto',
                width: 'clamp(240px, 20vw, 290px)',
                aspectRatio: '9/16',
                borderRadius: '20px',
                overflow: 'hidden',
                position: 'relative',
                background: '#0d0d0d',
                border: isHovered
                    ? '1.5px solid #cc1100'
                    : '1px solid rgba(0, 0, 0, 0.09)',
                cursor: 'pointer',
                transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.4s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.4s ease',
                transform: isHovered ? 'translateY(-10px) scale(1.02)' : 'translateY(0) scale(1)',
                boxShadow: isHovered
                    ? '0 24px 50px -12px rgba(0, 0, 0, 0.22), 0 0 0 2px #cc1100'
                    : '0 16px 36px -10px rgba(0, 0, 0, 0.14), 0 4px 12px rgba(0, 0, 0, 0.05)',
            }}
        >
            <video
                ref={videoRef}
                src={video.src}
                autoPlay
                playsInline
                muted
                loop
                preload="metadata"
                style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    display: 'block',
                    filter: isHovered ? 'brightness(1.06)' : 'brightness(0.97)',
                    transition: 'filter 0.3s ease',
                }}
            />

            {/* Subtle center Play Icon on Hover */}
            <div
                style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    zIndex: 3,
                    pointerEvents: 'none',
                    width: '56px',
                    height: '56px',
                    borderRadius: '50%',
                    background: 'rgba(0, 0, 0, 0.72)',
                    backdropFilter: 'blur(12px)',
                    border: '1px solid rgba(255, 255, 255, 0.35)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    opacity: isHovered ? 1 : 0,
                    transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                    boxShadow: '0 0 30px rgba(204, 17, 0, 0.6)',
                }}
            >
                <Play size={24} fill="#ffffff" color="#ffffff" style={{ marginLeft: '3px' }} />
            </div>

            {/* Minimal Clean Title Pill at Bottom */}
            <div
                style={{
                    position: 'absolute',
                    bottom: '14px',
                    left: '14px',
                    right: '14px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    zIndex: 3,
                    pointerEvents: 'none',
                    opacity: isHovered ? 1 : 0.9,
                    transition: 'opacity 0.25s ease',
                }}
            >
                <div
                    style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '7px',
                        background: 'rgba(0, 0, 0, 0.65)',
                        backdropFilter: 'blur(10px)',
                        border: '1px solid rgba(255, 255, 255, 0.16)',
                        borderRadius: '100px',
                        padding: '5px 12px',
                        boxShadow: '0 2px 10px rgba(0,0,0,0.4)',
                    }}
                >
                    <span
                        style={{
                            width: '6px',
                            height: '6px',
                            borderRadius: '50%',
                            background: '#ff3333',
                            boxShadow: '0 0 8px #ff3333',
                        }}
                    />
                    <span
                        style={{
                            fontFamily: "'Inter', sans-serif",
                            fontSize: '0.78rem',
                            fontWeight: 600,
                            color: '#ffffff',
                            letterSpacing: '0.01em',
                        }}
                    >
                        {video.title}
                    </span>
                </div>

                <div
                    style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '5px',
                        background: '#cc1100',
                        borderRadius: '100px',
                        padding: '4px 10px',
                        color: '#ffffff',
                        fontSize: '0.7rem',
                        fontFamily: "'Inter', sans-serif",
                        fontWeight: 600,
                        opacity: isHovered ? 1 : 0,
                        transform: isHovered ? 'translateX(0)' : 'translateX(6px)',
                        transition: 'all 0.25s ease',
                        boxShadow: '0 2px 8px rgba(204, 17, 0, 0.4)',
                    }}
                >
                    <Play size={10} fill="#fff" />
                    <span>Play</span>
                </div>
            </div>
        </div>
    );
};

/* ── Full Cinema Modal Player (Adaptive 16:9 Landscape & 9:16 Vertical) ── */
const VideoModal = ({ videoList, activeIndex, onClose, onNavigate }) => {
    const activeVideo = videoList[activeIndex];
    const modalVideoRef = useRef(null);
    const [isPlaying, setIsPlaying] = useState(true);
    const [isMuted, setIsMuted] = useState(false);
    const [progress, setProgress] = useState(0);
    const [duration, setDuration] = useState(0);
    const [currentTime, setCurrentTime] = useState(0);

    const isLandscape = activeVideo.aspect === '16/9';

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') onClose();
            if (e.key === 'ArrowLeft') onNavigate((activeIndex - 1 + videoList.length) % videoList.length);
            if (e.key === 'ArrowRight') onNavigate((activeIndex + 1) % videoList.length);
            if (e.key === ' ') {
                e.preventDefault();
                togglePlay();
            }
        };

        window.addEventListener('keydown', handleKeyDown);

        return () => {
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [activeIndex, videoList.length, onClose, onNavigate]);

    const handleTimeUpdate = () => {
        if (modalVideoRef.current) {
            const current = modalVideoRef.current.currentTime;
            const dur = modalVideoRef.current.duration || 1;
            setCurrentTime(current);
            setProgress((current / dur) * 100);
        }
    };

    const handleLoadedMetadata = () => {
        if (modalVideoRef.current) {
            setDuration(modalVideoRef.current.duration);
            modalVideoRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
        }
    };

    const handleSeek = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const clickPos = (e.clientX - rect.left) / rect.width;
        if (modalVideoRef.current && duration) {
            modalVideoRef.current.currentTime = clickPos * duration;
        }
    };

    const togglePlay = () => {
        if (modalVideoRef.current) {
            if (modalVideoRef.current.paused) {
                modalVideoRef.current.play();
                setIsPlaying(true);
            } else {
                modalVideoRef.current.pause();
                setIsPlaying(false);
            }
        }
    };

    const toggleMute = () => {
        if (modalVideoRef.current) {
            modalVideoRef.current.muted = !modalVideoRef.current.muted;
            setIsMuted(modalVideoRef.current.muted);
        }
    };

    const formatTime = (time) => {
        const mins = Math.floor(time / 60);
        const secs = Math.floor(time % 60);
        return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
    };

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            style={{
                position: 'fixed',
                inset: 0,
                zIndex: 100000,
                background: 'rgba(5, 5, 5, 0.94)',
                backdropFilter: 'blur(24px)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '20px',
            }}
        >
            <motion.div
                initial={{ scale: 0.92, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.92, opacity: 0, y: 20 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                onClick={(e) => e.stopPropagation()}
                style={{
                    position: 'relative',
                    width: '100%',
                    maxWidth: isLandscape ? '920px' : '460px',
                    height: isLandscape ? 'min(86vh, 620px)' : 'min(88vh, 830px)',
                    display: 'flex',
                    flexDirection: 'column',
                    background: '#0d0d0d',
                    borderRadius: '24px',
                    border: '1px solid rgba(255,255,255,0.14)',
                    boxShadow: '0 25px 60px -15px rgba(0,0,0,0.95), 0 0 50px -10px rgba(204, 17, 0, 0.3)',
                    overflow: 'hidden',
                    transition: 'max-width 0.3s ease, height 0.3s ease',
                }}
            >
                {/* Header Bar */}
                <div
                    style={{
                        padding: '16px 20px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        borderBottom: '1px solid rgba(255,255,255,0.08)',
                        background: 'rgba(18,18,18,0.9)',
                        backdropFilter: 'blur(10px)',
                        zIndex: 10,
                    }}
                >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <span
                            style={{
                                width: '8px',
                                height: '8px',
                                borderRadius: '50%',
                                background: '#ff3333',
                                boxShadow: '0 0 8px #ff3333',
                            }}
                        />
                        <span
                            style={{
                                fontFamily: "'Inter', sans-serif",
                                fontWeight: 600,
                                fontSize: '0.95rem',
                                color: '#fff',
                            }}
                        >
                            {activeVideo.title}
                        </span>
                        <span
                            style={{
                                fontFamily: "'Inter', sans-serif",
                                fontSize: '0.72rem',
                                color: 'rgba(255,255,255,0.5)',
                                background: 'rgba(255,255,255,0.06)',
                                padding: '2px 8px',
                                borderRadius: '6px',
                            }}
                        >
                            {isLandscape ? 'SAAS Explainer' : 'Social Reel'} • {activeIndex + 1} / {videoList.length}
                        </span>
                    </div>

                    <button
                        onClick={onClose}
                        style={{
                            background: 'rgba(255,255,255,0.08)',
                            border: '1px solid rgba(255,255,255,0.12)',
                            borderRadius: '50%',
                            width: '34px',
                            height: '34px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: '#fff',
                            cursor: 'pointer',
                            transition: 'all 0.2s',
                        }}
                    >
                        <X size={17} />
                    </button>
                </div>

                {/* Video Stage */}
                <div
                    style={{
                        flex: 1,
                        position: 'relative',
                        background: '#000',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        overflow: 'hidden',
                    }}
                    onClick={togglePlay}
                >
                    <video
                        ref={modalVideoRef}
                        key={activeVideo.src}
                        src={activeVideo.src}
                        autoPlay
                        playsInline
                        muted={isMuted}
                        loop
                        onTimeUpdate={handleTimeUpdate}
                        onLoadedMetadata={handleLoadedMetadata}
                        style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'contain',
                            display: 'block',
                            cursor: 'pointer',
                        }}
                    />

                    {!isPlaying && (
                        <div
                            style={{
                                position: 'absolute',
                                width: '64px',
                                height: '64px',
                                borderRadius: '50%',
                                background: 'rgba(0,0,0,0.7)',
                                backdropFilter: 'blur(10px)',
                                border: '1px solid rgba(255,255,255,0.25)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                color: '#fff',
                                pointerEvents: 'none',
                            }}
                        >
                            <Play size={26} fill="#fff" color="#fff" style={{ marginLeft: '4px' }} />
                        </div>
                    )}
                </div>

                {/* Bottom Cinema Controls */}
                <div
                    style={{
                        padding: '14px 20px',
                        background: 'rgba(14,14,14,0.96)',
                        borderTop: '1px solid rgba(255,255,255,0.08)',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '12px',
                        zIndex: 10,
                    }}
                >
                    {/* Progress scrubber */}
                    <div
                        onClick={handleSeek}
                        style={{
                            position: 'relative',
                            width: '100%',
                            height: '6px',
                            background: 'rgba(255,255,255,0.12)',
                            borderRadius: '3px',
                            cursor: 'pointer',
                        }}
                    >
                        <div
                            style={{
                                width: `${progress}%`,
                                height: '100%',
                                background: '#ff3333',
                                borderRadius: '3px',
                                position: 'relative',
                                boxShadow: '0 0 12px rgba(255,51,51,0.8)',
                            }}
                        >
                            <div
                                style={{
                                    position: 'absolute',
                                    right: '-5px',
                                    top: '-3px',
                                    width: '12px',
                                    height: '12px',
                                    borderRadius: '50%',
                                    background: '#fff',
                                    boxShadow: '0 2px 6px rgba(0,0,0,0.6)',
                                }}
                            />
                        </div>
                    </div>

                    {/* Controls Row */}
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                            <button
                                onClick={togglePlay}
                                style={{
                                    color: '#fff',
                                    cursor: 'pointer',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    background: 'none',
                                    border: 'none',
                                }}
                            >
                                {isPlaying ? <Pause size={20} /> : <Play size={20} fill="#fff" />}
                            </button>

                            <button
                                onClick={toggleMute}
                                style={{
                                    color: isMuted ? 'rgba(255,255,255,0.5)' : '#fff',
                                    cursor: 'pointer',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    background: 'none',
                                    border: 'none',
                                }}
                            >
                                {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} color="#ff3333" />}
                            </button>

                            <span
                                style={{
                                    fontFamily: "'Inter', sans-serif",
                                    fontSize: '0.74rem',
                                    color: 'rgba(255,255,255,0.5)',
                                    fontWeight: 500,
                                }}
                            >
                                {formatTime(currentTime)} / {formatTime(duration)}
                            </span>
                        </div>

                        {/* Navigation Buttons for switching videos */}
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <button
                                onClick={() => onNavigate((activeIndex - 1 + videoList.length) % videoList.length)}
                                title="Previous Work"
                                style={{
                                    background: 'rgba(255,255,255,0.08)',
                                    border: '1px solid rgba(255,255,255,0.12)',
                                    borderRadius: '8px',
                                    padding: '6px 12px',
                                    color: '#fff',
                                    cursor: 'pointer',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '4px',
                                    fontSize: '0.74rem',
                                    fontFamily: "'Inter', sans-serif",
                                    fontWeight: 600,
                                }}
                            >
                                <ChevronLeft size={14} /> Prev
                            </button>

                            <button
                                onClick={() => onNavigate((activeIndex + 1) % videoList.length)}
                                title="Next Work"
                                style={{
                                    background: 'rgba(255,255,255,0.08)',
                                    border: '1px solid rgba(255,255,255,0.12)',
                                    borderRadius: '8px',
                                    padding: '6px 12px',
                                    color: '#fff',
                                    cursor: 'pointer',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '4px',
                                    fontSize: '0.74rem',
                                    fontFamily: "'Inter', sans-serif",
                                    fontWeight: 600,
                                }}
                            >
                                Next <ChevronRight size={14} />
                            </button>
                        </div>
                    </div>
                </div>
            </motion.div>
        </motion.div>
    );
};

/* ── Modal Video Card Component (Proper Aspect Ratio & Alignment) ── */
const ModalVideoCard = ({ video, allVideos, onSelectVideo }) => {
    const isLandscape = video.aspect === '16/9';
    return (
        <div
            onClick={() => onSelectVideo(video, allVideos)}
            style={{
                position: 'relative',
                borderRadius: '20px',
                overflow: 'hidden',
                background: '#0d0d0d',
                cursor: 'pointer',
                aspectRatio: isLandscape ? '16/9' : '9/16',
                border: '1px solid rgba(0, 0, 0, 0.08)',
                boxShadow: '0 8px 24px -6px rgba(0, 0, 0, 0.08)',
                transition: 'transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.3s ease, border-color 0.3s ease',
            }}
            onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-5px) scale(1.02)';
                e.currentTarget.style.boxShadow = '0 18px 36px -8px rgba(0, 0, 0, 0.2), 0 0 0 2px #cc1100';
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0) scale(1)';
                e.currentTarget.style.boxShadow = '0 8px 24px -6px rgba(0, 0, 0, 0.08)';
            }}
        >
            <video
                src={video.src}
                autoPlay
                playsInline
                muted
                loop
                preload="metadata"
                style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    display: 'block',
                }}
            />

            {/* Top Format Tag */}
            <div
                style={{
                    position: 'absolute',
                    top: '12px',
                    left: '12px',
                    zIndex: 2,
                    background: 'rgba(0, 0, 0, 0.65)',
                    backdropFilter: 'blur(8px)',
                    borderRadius: '100px',
                    padding: '4px 10px',
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '0.68rem',
                    fontWeight: 600,
                    color: '#ffffff',
                    border: '1px solid rgba(255, 255, 255, 0.15)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '5px',
                }}
            >
                {isLandscape ? <Monitor size={12} /> : <Smartphone size={12} />}
                <span>{video.category}</span>
            </div>

            {/* Bottom Title & Play cue */}
            <div
                style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    padding: '28px 14px 12px',
                    background: 'linear-gradient(180deg, transparent 0%, rgba(0, 0, 0, 0.88) 100%)',
                    zIndex: 2,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    color: '#ffffff',
                }}
            >
                <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '0.82rem', fontWeight: 600 }}>
                    {video.title}
                </span>
                <div
                    style={{
                        width: '28px',
                        height: '28px',
                        borderRadius: '50%',
                        background: '#cc1100',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 2px 8px rgba(204, 17, 0, 0.4)',
                        flexShrink: 0,
                    }}
                >
                    <Play size={13} fill="#ffffff" color="#ffffff" style={{ marginLeft: '2px' }} />
                </div>
            </div>
        </div>
    );
};

/* ── View All Projects Gallery Modal ── */
const AllProjectsModal = ({ isOpen, onClose, onSelectVideo }) => {
    const [filter, setFilter] = useState('all');

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'Escape') onClose();
        };
        if (isOpen) {
            window.addEventListener('keydown', handleKeyDown);
        }
        return () => {
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    const allVideos = [...saasVideos, ...verticalVideos];

    const getFilteredVideos = () => {
        if (filter === 'saas') return saasVideos;
        if (filter === 'motion') return verticalVideos.filter((v) => v.category === 'Motion Graphic');
        if (filter === 'reels') return verticalVideos.filter((v) => v.category === 'Social Reel');
        return allVideos;
    };

    const currentVideos = getFilteredVideos();

    const reelsCount = verticalVideos.filter((v) => v.category === 'Social Reel').length;
    const motionCount = verticalVideos.filter((v) => v.category === 'Motion Graphic').length;

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            style={{
                position: 'fixed',
                inset: 0,
                zIndex: 99999,
                background: 'rgba(10, 10, 10, 0.78)',
                backdropFilter: 'blur(20px) saturate(160%)',
                WebkitBackdropFilter: 'blur(20px) saturate(160%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: 'clamp(12px, 2.5vw, 32px)',
            }}
        >
            <motion.div
                initial={{ scale: 0.94, opacity: 0, y: 16 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.94, opacity: 0, y: 16 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                onClick={(e) => e.stopPropagation()}
                style={{
                    position: 'relative',
                    width: '100%',
                    maxWidth: '1240px',
                    height: 'min(92vh, 900px)',
                    background: '#ffffff',
                    borderRadius: '28px',
                    border: '1px solid rgba(0, 0, 0, 0.08)',
                    boxShadow: '0 30px 100px -20px rgba(0, 0, 0, 0.45)',
                    display: 'flex',
                    flexDirection: 'column',
                    overflow: 'hidden',
                }}
            >
                {/* Modal Header */}
                <div
                    style={{
                        padding: 'clamp(14px, 2vw, 22px) clamp(18px, 3vw, 32px)',
                        borderBottom: '1px solid rgba(0, 0, 0, 0.07)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        flexWrap: 'wrap',
                        gap: '14px',
                        background: 'rgba(255, 255, 255, 0.95)',
                        backdropFilter: 'blur(16px)',
                        zIndex: 10,
                    }}
                >
                    <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                            <span
                                style={{
                                    fontFamily: "'Inter', sans-serif",
                                    fontSize: '0.72rem',
                                    fontWeight: 500,
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.06em',
                                    color: '#cc1100',
                                    background: 'rgba(204, 17, 0, 0.08)',
                                    padding: '4px 10px',
                                    borderRadius: '100px',
                                }}
                            >
                                Project Archive
                            </span>
                        </div>
                        <h2
                            style={{
                                fontFamily: "'Inter', sans-serif",
                                fontWeight: 600,
                                fontSize: 'clamp(1.25rem, 2vw, 1.65rem)',
                                color: '#111111',
                                margin: 0,
                                letterSpacing: '-0.02em',
                            }}
                        >
                            All Works & Productions
                        </h2>
                    </div>

                    {/* Filter Pills & Close Button */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                        <div
                            style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '4px',
                                background: '#f5f5f7',
                                padding: '4px',
                                borderRadius: '100px',
                                flexWrap: 'wrap',
                            }}
                        >
                            {[
                                { key: 'all', label: 'All' },
                                { key: 'saas', label: 'SAAS Explainer' },
                                { key: 'reels', label: 'Social Reels' },
                                { key: 'motion', label: 'Motion Graphics' },
                            ].map((tab) => (
                                <button
                                    key={tab.key}
                                    onClick={() => setFilter(tab.key)}
                                    style={{
                                        border: 'none',
                                        background: filter === tab.key ? '#111111' : 'transparent',
                                        color: filter === tab.key ? '#ffffff' : '#555558',
                                        padding: '6px 14px',
                                        borderRadius: '100px',
                                        fontFamily: "'Inter', sans-serif",
                                        fontSize: '0.78rem',
                                        fontWeight: 600,
                                        cursor: 'pointer',
                                        transition: 'all 0.2s ease',
                                    }}
                                >
                                    {tab.label}
                                </button>
                            ))}
                        </div>

                        {/* Close button */}
                        <button
                            onClick={onClose}
                            style={{
                                width: '38px',
                                height: '38px',
                                borderRadius: '50%',
                                border: '1px solid rgba(0, 0, 0, 0.08)',
                                background: '#f5f5f7',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                cursor: 'pointer',
                                color: '#111111',
                                transition: 'all 0.2s ease',
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.background = '#111111';
                                e.currentTarget.style.color = '#ffffff';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.background = '#f5f5f7';
                                e.currentTarget.style.color = '#111111';
                            }}
                            title="Close (Esc)"
                        >
                            <X size={18} />
                        </button>
                    </div>
                </div>

                {/* Modal Scrollable Body */}
                <div
                    style={{
                        flex: 1,
                        overflowY: 'auto',
                        padding: 'clamp(18px, 2.5vw, 32px)',
                        background: '#fafafa',
                    }}
                >
                    {filter === 'all' ? (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '36px' }}>
                            {/* Section 1: 16:9 SAAS Explainer Videos */}
                            <div>
                                <div
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'space-between',
                                        marginBottom: '16px',
                                        paddingBottom: '10px',
                                        borderBottom: '1px solid rgba(0, 0, 0, 0.06)',
                                    }}
                                >
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                        <div
                                            style={{
                                                width: '26px',
                                                height: '26px',
                                                borderRadius: '8px',
                                                background: 'rgba(204, 17, 0, 0.08)',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                color: '#cc1100',
                                            }}
                                        >
                                            <Monitor size={15} />
                                        </div>
                                        <h3
                                            style={{
                                                fontFamily: "'Inter', sans-serif",
                                                fontWeight: 600,
                                                fontSize: '1.05rem',
                                                color: '#111111',
                                                margin: 0,
                                                letterSpacing: '-0.015em',
                                            }}
                                        >
                                            SAAS Explainer Videos
                                        </h3>
                                    </div>
                                </div>

                                <div
                                    style={{
                                        display: 'grid',
                                        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                                        gap: '20px',
                                    }}
                                >
                                    {saasVideos.map((video) => (
                                        <ModalVideoCard
                                            key={video.id}
                                            video={video}
                                            allVideos={allVideos}
                                            onSelectVideo={onSelectVideo}
                                        />
                                    ))}
                                </div>
                            </div>

                            {/* Section 2: 9:16 Mobile Reels & Motion Graphics */}
                            <div>
                                <div
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'space-between',
                                        marginBottom: '16px',
                                        paddingBottom: '10px',
                                        borderBottom: '1px solid rgba(0, 0, 0, 0.06)',
                                    }}
                                >
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                        <div
                                            style={{
                                                width: '26px',
                                                height: '26px',
                                                borderRadius: '8px',
                                                background: 'rgba(204, 17, 0, 0.08)',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                color: '#cc1100',
                                            }}
                                        >
                                            <Smartphone size={15} />
                                        </div>
                                        <h3
                                            style={{
                                                fontFamily: "'Inter', sans-serif",
                                                fontWeight: 600,
                                                fontSize: '1.05rem',
                                                color: '#111111',
                                                margin: 0,
                                                letterSpacing: '-0.015em',
                                            }}
                                        >
                                            Mobile Reels & Motion Graphics
                                        </h3>
                                        <span
                                            style={{
                                                background: 'rgba(0, 0, 0, 0.05)',
                                                color: '#555',
                                                fontFamily: "'Inter', sans-serif",
                                                fontSize: '0.72rem',
                                                fontWeight: 500,
                                                padding: '2px 8px',
                                                borderRadius: '100px',
                                            }}
                                        >
                                            Vertical Formats
                                        </span>
                                    </div>
                                </div>

                                <div
                                    style={{
                                        display: 'grid',
                                        gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
                                        gap: '20px',
                                    }}
                                >
                                    {verticalVideos.map((video) => (
                                        <ModalVideoCard
                                            key={video.id}
                                            video={video}
                                            allVideos={allVideos}
                                            onSelectVideo={onSelectVideo}
                                        />
                                    ))}
                                </div>
                            </div>
                        </div>
                    ) : (
                        /* Filtered Grid View: SAAS (16:9) or Mobile (9:16) */
                        <div
                            style={{
                                display: 'grid',
                                gridTemplateColumns: filter === 'saas'
                                    ? 'repeat(auto-fit, minmax(320px, 1fr))'
                                    : 'repeat(auto-fill, minmax(200px, 1fr))',
                                gap: '20px',
                            }}
                        >
                            {currentVideos.map((video) => (
                                <ModalVideoCard
                                    key={video.id}
                                    video={video}
                                    allVideos={currentVideos}
                                    onSelectVideo={onSelectVideo}
                                />
                            ))}
                        </div>
                    )}
                </div>
            </motion.div>
        </motion.div>
    );
};

/* ── Main Works Component ── */
const Works = () => {
    const [modalData, setModalData] = useState(null);
    const [activeTab, setActiveTab] = useState('all'); // 'all' | 'saas' | 'reels'
    const [isAllProjectsOpen, setIsAllProjectsOpen] = useState(false);

    // Synchronize modal state with document.body for navbar hide & scroll lock
    useEffect(() => {
        const isAnyModalOpen = Boolean(modalData || isAllProjectsOpen);
        if (isAnyModalOpen) {
            document.body.classList.add('modal-open');
            document.body.style.overflow = 'hidden';
        } else {
            document.body.classList.remove('modal-open');
            document.body.style.overflow = '';
        }
        return () => {
            document.body.classList.remove('modal-open');
            document.body.style.overflow = '';
        };
    }, [modalData, isAllProjectsOpen]);

    // Duplicated array for seamless marquee loop of 9:16 videos
    const marqueeVideos = [...verticalVideos, ...verticalVideos];

    const openModal = (video, list) => {
        const index = list.findIndex((v) => v.id === video.id);
        setModalData({
            videoList: list,
            activeIndex: index !== -1 ? index : 0,
        });
    };

    const closeModal = () => {
        setModalData(null);
    };

    const handleNavigateModal = (newIndex) => {
        if (modalData) {
            setModalData({ ...modalData, activeIndex: newIndex });
        }
    };

    return (
        <section
            id="works"
            style={{
                position: 'relative',
                width: '100%',
                padding: 'clamp(80px, 10vw, 130px) 0 clamp(40px, 5vw, 60px) 0',
                background: 'transparent',
                overflow: 'hidden',
                color: '#111111',
            }}
        >
            {/* Anchor tag for backwards-compatible #services links */}
            <span id="services" style={{ position: 'absolute', top: 0, left: 0, opacity: 0, pointerEvents: 'none' }} />

            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap');

                @keyframes infiniteScrollSlow {
                    0% {
                        transform: translateX(0);
                    }
                    100% {
                        transform: translateX(-50%);
                    }
                }

                .infinite-marquee-track {
                    display: flex;
                    gap: 24px;
                    width: max-content;
                    animation: infiniteScrollSlow 55s linear infinite;
                    will-change: transform;
                }

                .infinite-marquee-container:hover .infinite-marquee-track {
                    animation-play-state: paused;
                }

                .filter-tab-btn {
                    transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
                }

                @media (max-width: 768px) {
                    .infinite-marquee-track {
                        gap: 16px;
                        animation-duration: 40s;
                    }
                }
            `}</style>

            {/* Grain background texture */}
            <div
                style={{
                    position: 'absolute',
                    inset: 0,
                    zIndex: 0,
                    pointerEvents: 'none',
                    opacity: 0.45,
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.18'/%3E%3C/svg%3E")`,
                }}
            />

            {/* Subtle atmospheric ambient glow */}
            <div
                style={{
                    position: 'absolute',
                    top: '15%',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: '850px',
                    height: '500px',
                    background: 'radial-gradient(ellipse at center, rgba(204, 17, 0, 0.05) 0%, transparent 75%)',
                    filter: 'blur(90px)',
                    zIndex: 0,
                    pointerEvents: 'none',
                }}
            />

            {/* Content Container */}
            <div style={{ position: 'relative', zIndex: 1 }}>
                {/* ── Section Header ── */}
                <div
                    style={{
                        maxWidth: '1200px',
                        margin: '0 auto clamp(36px, 5vw, 56px)',
                        padding: '0 clamp(20px, 5vw, 80px)',
                        textAlign: 'center',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                    }}
                >
                    <motion.span
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        style={{
                            display: 'inline-block',
                            fontFamily: "'Inter', sans-serif",
                            fontSize: '0.74rem',
                            fontWeight: 500,
                            textTransform: 'uppercase',
                            letterSpacing: '0.06em',
                            color: '#cc1100',
                            background: 'rgba(204, 17, 0, 0.08)',
                            border: '1px solid rgba(204, 17, 0, 0.18)',
                            padding: '6px 14px',
                            borderRadius: '100px',
                            marginBottom: '14px',
                        }}
                    >
                        Portfolio Showcase
                    </motion.span>

                    <motion.h2
                        initial={{ opacity: 0, y: 24 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                        style={{
                            fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
                            fontWeight: 600,
                            fontSize: 'clamp(2.4rem, 5.2vw, 4.2rem)',
                            lineHeight: 1.1,
                            color: '#111111',
                            margin: '0 0 16px 0',
                            letterSpacing: '-0.02em',
                        }}
                    >
                        Featured <span style={{ color: '#cc1100' }}>Works</span>
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        style={{
                            fontFamily: "'Inter', sans-serif",
                            fontSize: 'clamp(0.95rem, 1.25vw, 1.05rem)',
                            color: '#555558',
                            maxWidth: '600px',
                            lineHeight: 1.6,
                            margin: '0 0 24px 0',
                        }}
                    >
                        From cinematic 16:9 SAAS product explanations to high-retention 9:16 viral reels and kinetic motion graphics.
                    </motion.p>

                    {/* ── Apple-Style Segmented Filter Tabs ── */}
                    <motion.div
                        initial={{ opacity: 0, y: 14 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.25 }}
                        style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '8px',
                            background: 'rgba(255, 255, 255, 0.85)',
                            padding: '6px',
                            borderRadius: '100px',
                            border: '1px solid rgba(0, 0, 0, 0.08)',
                            boxShadow: '0 4px 16px rgba(0, 0, 0, 0.05)',
                            backdropFilter: 'blur(16px)',
                            flexWrap: 'wrap',
                            justifyContent: 'center',
                        }}
                    >
                        <button
                            onClick={() => setActiveTab('all')}
                            className="filter-tab-btn"
                            style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '6px',
                                padding: '8px 18px',
                                borderRadius: '100px',
                                border: 'none',
                                background: activeTab === 'all' ? '#111111' : 'transparent',
                                color: activeTab === 'all' ? '#ffffff' : '#555558',
                                fontFamily: "'Inter', sans-serif",
                                fontSize: '0.82rem',
                                fontWeight: 600,
                                cursor: 'pointer',
                                boxShadow: activeTab === 'all' ? '0 4px 12px rgba(0,0,0,0.15)' : 'none',
                            }}
                        >
                            <LayoutGrid size={14} />
                            <span>All Works</span>
                        </button>

                        <button
                            onClick={() => setActiveTab('saas')}
                            className="filter-tab-btn"
                            style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '6px',
                                padding: '8px 18px',
                                borderRadius: '100px',
                                border: 'none',
                                background: activeTab === 'saas' ? '#111111' : 'transparent',
                                color: activeTab === 'saas' ? '#ffffff' : '#555558',
                                fontFamily: "'Inter', sans-serif",
                                fontSize: '0.82rem',
                                fontWeight: 600,
                                cursor: 'pointer',
                                boxShadow: activeTab === 'saas' ? '0 4px 12px rgba(0,0,0,0.15)' : 'none',
                            }}
                        >
                            <Monitor size={14} />
                            <span>SAAS Explainers</span>
                        </button>

                        <button
                            onClick={() => setActiveTab('reels')}
                            className="filter-tab-btn"
                            style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '6px',
                                padding: '8px 18px',
                                borderRadius: '100px',
                                border: 'none',
                                background: activeTab === 'reels' ? '#111111' : 'transparent',
                                color: activeTab === 'reels' ? '#ffffff' : '#555558',
                                fontFamily: "'Inter', sans-serif",
                                fontSize: '0.82rem',
                                fontWeight: 600,
                                cursor: 'pointer',
                                boxShadow: activeTab === 'reels' ? '0 4px 12px rgba(0,0,0,0.15)' : 'none',
                            }}
                        >
                            <Smartphone size={14} />
                            <span>Reels & Motion</span>
                        </button>

                        <button
                            onClick={() => setIsAllProjectsOpen(true)}
                            className="filter-tab-btn"
                            style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '6px',
                                padding: '8px 18px',
                                borderRadius: '100px',
                                border: '1px solid rgba(204, 17, 0, 0.25)',
                                background: 'rgba(204, 17, 0, 0.08)',
                                color: '#cc1100',
                                fontFamily: "'Inter', sans-serif",
                                fontSize: '0.82rem',
                                fontWeight: 600,
                                cursor: 'pointer',
                                transition: 'all 0.2s ease',
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.background = '#cc1100';
                                e.currentTarget.style.color = '#ffffff';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.background = 'rgba(204, 17, 0, 0.08)';
                                e.currentTarget.style.color = '#cc1100';
                            }}
                        >
                            <LayoutGrid size={14} />
                            <span>View All</span>
                            <ArrowUpRight size={13} />
                        </button>
                    </motion.div>
                </div>

                {/* ══════════════════════════════════════════════════════
                    SECTION 1: 16:9 LANDSCAPE SAAS EXPLAINERS
                    ══════════════════════════════════════════════════════ */}
                {(activeTab === 'all' || activeTab === 'saas') && (
                    <div
                        style={{
                            maxWidth: '1200px',
                            margin: '0 auto clamp(40px, 6vw, 70px)',
                            padding: '0 clamp(20px, 5vw, 80px)',
                        }}
                    >
                        {/* Sub-header for SAAS Section */}
                        <div style={{ marginBottom: '24px', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
                            <div>
                                <div
                                    style={{
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        gap: '6px',
                                        color: '#cc1100',
                                        fontFamily: "'Inter', sans-serif",
                                        fontSize: '0.74rem',
                                        fontWeight: 500,
                                        letterSpacing: '0.06em',
                                        textTransform: 'uppercase',
                                        marginBottom: '6px',
                                    }}
                                >
                                    <Monitor size={14} />
                                    <span>Software & Product Motion</span>
                                </div>
                                <h3
                                    style={{
                                        fontFamily: "'Inter', sans-serif",
                                        fontWeight: 600,
                                        fontSize: 'clamp(1.4rem, 2.5vw, 2rem)',
                                        color: '#111111',
                                        margin: 0,
                                        letterSpacing: '-0.02em',
                                    }}
                                >
                                    SAAS Explanation Videos
                                </h3>
                            </div>

                            <span
                                style={{
                                    fontFamily: "'Inter', sans-serif",
                                    fontSize: '0.82rem',
                                    color: '#66666a',
                                }}
                            >
                                Featured Widescreen Projects • Click to play with audio
                            </span>
                        </div>

                        {/* 3-Column Landscape Grid */}
                        <div
                            style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                                gap: 'clamp(20px, 2.5vw, 28px)',
                            }}
                        >
                            {saasVideos.map((video) => (
                                <LandscapeCard
                                    key={video.id}
                                    video={video}
                                    onSelect={() => openModal(video, saasVideos)}
                                />
                            ))}
                        </div>
                    </div>
                )}

                {/* ══════════════════════════════════════════════════════
                    SECTION 2: 9:16 VERTICAL SOCIAL REELS & MOTION GRAPHICS
                    ══════════════════════════════════════════════════════ */}
                {(activeTab === 'all' || activeTab === 'reels') && (
                    <div>
                        {/* Sub-header for Vertical Reels */}
                        <div
                            style={{
                                maxWidth: '1200px',
                                margin: '0 auto 20px auto',
                                padding: '0 clamp(20px, 5vw, 80px)',
                                display: 'flex',
                                alignItems: 'flex-end',
                                justifyContent: 'space-between',
                                flexWrap: 'wrap',
                                gap: '12px',
                            }}
                        >
                            <div>
                                <div
                                    style={{
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        gap: '6px',
                                        color: '#cc1100',
                                        fontFamily: "'Inter', sans-serif",
                                        fontSize: '0.74rem',
                                        fontWeight: 500,
                                        letterSpacing: '0.06em',
                                        textTransform: 'uppercase',
                                        marginBottom: '6px',
                                    }}
                                >
                                    <Smartphone size={14} />
                                    <span>High-Retention Mobile Formats</span>
                                </div>
                                <h3
                                    style={{
                                        fontFamily: "'Inter', sans-serif",
                                        fontWeight: 600,
                                        fontSize: 'clamp(1.4rem, 2.5vw, 2rem)',
                                        color: '#111111',
                                        margin: 0,
                                        letterSpacing: '-0.02em',
                                    }}
                                >
                                    Reels & Motion Graphics
                                </h3>
                            </div>

                            <span
                                style={{
                                    fontFamily: "'Inter', sans-serif",
                                    fontSize: '0.82rem',
                                    color: '#66666a',
                                }}
                            >
                                Infinite marquee • Hover to pause
                            </span>
                        </div>

                        {/* Infinite Horizontal Scrolling Video Marquee */}
                        <div
                            className="infinite-marquee-container"
                            style={{
                                position: 'relative',
                                width: '100%',
                                overflow: 'hidden',
                                padding: '16px 0 32px',
                            }}
                        >
                            {/* Left Smooth Fade-out Mask matching white background */}
                            <div
                                style={{
                                    position: 'absolute',
                                    left: 0,
                                    top: 0,
                                    bottom: 0,
                                    width: 'clamp(60px, 12vw, 180px)',
                                    background: 'linear-gradient(90deg, #ffffff 0%, rgba(255, 255, 255, 0.85) 50%, transparent 100%)',
                                    zIndex: 4,
                                    pointerEvents: 'none',
                                }}
                            />

                            {/* Right Smooth Fade-out Mask matching white background */}
                            <div
                                style={{
                                    position: 'absolute',
                                    right: 0,
                                    top: 0,
                                    bottom: 0,
                                    width: 'clamp(60px, 12vw, 180px)',
                                    background: 'linear-gradient(270deg, #ffffff 0%, rgba(255, 255, 255, 0.85) 50%, transparent 100%)',
                                    zIndex: 4,
                                    pointerEvents: 'none',
                                }}
                            />

                            {/* Continuous Marquee Track */}
                            <div className="infinite-marquee-track">
                                {marqueeVideos.map((video, idx) => (
                                    <VerticalCard
                                        key={`${video.id}-${idx}`}
                                        video={video}
                                        onSelect={() => openModal(video, verticalVideos)}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {/* ── Prominent "View All Projects" CTA Button ── */}
                <div
                    style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginTop: 'clamp(36px, 5vw, 56px)',
                        padding: '0 20px',
                        gap: '12px',
                    }}
                >
                    <motion.button
                        whileHover={{ scale: 1.03, y: -2 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setIsAllProjectsOpen(true)}
                        style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '12px',
                            padding: '16px 36px',
                            borderRadius: '100px',
                            background: '#111111',
                            color: '#ffffff',
                            fontFamily: "'Inter', sans-serif",
                            fontSize: '0.94rem',
                            fontWeight: 600,
                            letterSpacing: '-0.01em',
                            cursor: 'pointer',
                            border: '1px solid rgba(0, 0, 0, 0.1)',
                            boxShadow: '0 12px 32px -8px rgba(0, 0, 0, 0.25), 0 4px 10px rgba(0, 0, 0, 0.08)',
                            transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                        }}
                    >
                        <LayoutGrid size={18} color="#ffffff" />
                        <span>View All Projects</span>
                        <ArrowUpRight size={17} color="rgba(255, 255, 255, 0.75)" />
                    </motion.button>

                    <span
                        style={{
                            fontFamily: "'Inter', sans-serif",
                            fontSize: '0.8rem',
                            color: '#66666a',
                        }}
                    >
                        Explore all SAAS explainers, mobile reels & motion graphics in gallery
                    </span>
                </div>
            </div>

            {/* ── View All Projects Gallery Modal ── */}
            <AnimatePresence>
                {isAllProjectsOpen && (
                    <AllProjectsModal
                        isOpen={isAllProjectsOpen}
                        onClose={() => setIsAllProjectsOpen(false)}
                        onSelectVideo={(video, list) => openModal(video, list)}
                    />
                )}
            </AnimatePresence>

            {/* ── Cinema Lightbox Modal Player (Adaptive Widescreen & Vertical) ── */}
            <AnimatePresence>
                {modalData && (
                    <VideoModal
                        videoList={modalData.videoList}
                        activeIndex={modalData.activeIndex}
                        onClose={closeModal}
                        onNavigate={handleNavigateModal}
                    />
                )}
            </AnimatePresence>
        </section>
    );
};

export default Works;
