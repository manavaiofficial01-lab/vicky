import React from 'react';
import { motion } from 'framer-motion';
import profileImage from '../../assets/image-2.png';
import { Briefcase, Calendar, MapPin, CheckCircle2, Sparkles } from 'lucide-react';

const experiences = [
    {
        company: 'VDart',
        role: 'Video Editor & Motion Designer',
        type: 'Full-time',
        period: 'Apr 2026 – Present',
        location: 'Trichy · On-site',
        skills: ['After Effects', 'Premiere Pro', 'Motion Design'],
        current: true,
    },
    {
        company: 'Rategle Technologies',
        role: 'Video Editor',
        type: 'Full-time',
        period: 'Jul 2024 – Mar 2026 · 1 yr 9 mos',
        location: 'On-site',
        skills: ['Video Editing', 'Color Grading', 'Sound Design'],
        current: false,
    },
];

const skills = [
    'Adobe Premiere Pro',
    'After Effects',
    'DaVinci Resolve',
    'Color Grading',
    'Sound Design',
    'Motion Graphics',
    'Social Media Reels',
    'SAAS Explainer Videos',
];

const MobileAbout = () => {
    return (
        <section
            id="about"
            style={{
                position: 'relative',
                width: '100%',
                padding: '48px 16px 60px 16px',
                background: '#ffffff',
                color: '#111111',
                overflow: 'hidden',
            }}
        >
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');

                .mobile-about-card {
                    background: rgba(255, 255, 255, 0.95);
                    border: 1px solid rgba(0, 0, 0, 0.08);
                    border-radius: 20px;
                    padding: 20px;
                    box-shadow: 0 10px 28px -6px rgba(0, 0, 0, 0.06);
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

            <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', gap: '32px' }}>
                {/* Section Header */}
                <div data-aos="fade-up">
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
                        <span>About & Experience</span>
                    </div>

                    <h2
                        style={{
                            fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
                            fontWeight: 600,
                            fontSize: '1.9rem',
                            lineHeight: 1.15,
                            color: '#111111',
                            letterSpacing: '-0.02em',
                            margin: '0 0 12px 0',
                        }}
                    >
                        Transforming Ideas into <span style={{ color: '#cc1100' }}>High-Impact</span> Motion.
                    </h2>

                    <p
                        style={{
                            fontFamily: "'Inter', sans-serif",
                            fontSize: '0.92rem',
                            color: '#555558',
                            lineHeight: 1.6,
                            margin: 0,
                        }}
                    >
                        Hi, I’m <strong>Vignesh</strong> — a professional video editor and motion designer specializing in high-conversion SAAS explainer videos, dynamic social media reels, and commercial motion assets.
                    </p>
                </div>

                {/* Profile Photo Card */}
                <div
                    data-aos="fade-up"
                    data-aos-delay="100"
                    style={{
                        position: 'relative',
                        width: '100%',
                        borderRadius: '24px',
                        overflow: 'hidden',
                        background: '#f6f6f8',
                        border: '1px solid rgba(0, 0, 0, 0.08)',
                        boxShadow: '0 12px 32px -8px rgba(0, 0, 0, 0.08)',
                    }}
                >
                    <img
                        src={profileImage}
                        alt="Vignesh Profile"
                        style={{
                            width: '100%',
                            height: 'auto',
                            maxHeight: '340px',
                            objectFit: 'cover',
                            objectPosition: 'center 20%',
                            display: 'block',
                        }}
                    />
                    {/* Floating Overlay Badge */}
                    <div
                        style={{
                            position: 'absolute',
                            bottom: '14px',
                            left: '14px',
                            right: '14px',
                            padding: '12px 16px',
                            borderRadius: '16px',
                            background: 'rgba(255, 255, 255, 0.92)',
                            backdropFilter: 'blur(16px)',
                            border: '1px solid rgba(0, 0, 0, 0.08)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                        }}
                    >
                        <div>
                            <div style={{ fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: '0.95rem', color: '#111111' }}>
                                Modha Vignesh K
                            </div>
                            <div style={{ fontFamily: "'Inter', sans-serif", fontSize: '0.72rem', color: '#66666a', fontWeight: 400 }}>
                                Trichy, India · Available Worldwide
                            </div>
                        </div>
                        <span
                            style={{
                                padding: '4px 10px',
                                borderRadius: '100px',
                                background: '#f0fdf4',
                                border: '1px solid #bbf7d0',
                                color: '#15803d',
                                fontFamily: "'Inter', sans-serif",
                                fontSize: '0.68rem',
                                fontWeight: 500,
                            }}
                        >
                            Active Pro
                        </span>
                    </div>
                </div>

                {/* Experience History Timeline */}
                <div data-aos="fade-up" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                    <div
                        style={{
                            fontFamily: "'Inter', sans-serif",
                            fontSize: '0.74rem',
                            fontWeight: 600,
                            textTransform: 'uppercase',
                            letterSpacing: '0.06em',
                            color: '#88888c',
                            marginBottom: '4px',
                        }}
                    >
                        Work Experience
                    </div>

                    {experiences.map((exp, index) => (
                        <div
                            key={index}
                            className="mobile-about-card"
                            data-aos="fade-up"
                            data-aos-delay={index * 80}
                        >
                            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '10px' }}>
                                <div>
                                    <h3
                                        style={{
                                            fontFamily: "'Inter', sans-serif",
                                            fontWeight: 600,
                                            fontSize: '1.05rem',
                                            color: '#111111',
                                            margin: '0 0 2px 0',
                                            letterSpacing: '-0.015em',
                                        }}
                                    >
                                        {exp.company}
                                    </h3>
                                    <div
                                        style={{
                                            fontFamily: "'Inter', sans-serif",
                                            fontWeight: 500,
                                            fontSize: '0.84rem',
                                            color: '#cc1100',
                                        }}
                                    >
                                        {exp.role}
                                    </div>
                                </div>

                                {exp.current && (
                                    <span
                                        style={{
                                            padding: '4px 10px',
                                            borderRadius: '100px',
                                            background: '#f0fdf4',
                                            border: '1px solid #bbf7d0',
                                            color: '#15803d',
                                            fontFamily: "'Inter', sans-serif",
                                            fontSize: '0.65rem',
                                            fontWeight: 500,
                                            textTransform: 'uppercase',
                                        }}
                                    >
                                        Current
                                    </span>
                                )}
                            </div>

                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '14px' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '5px', color: '#66666a', fontSize: '0.74rem', fontFamily: "'Inter', sans-serif" }}>
                                    <Calendar size={13} />
                                    <span>{exp.period}</span>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '5px', color: '#66666a', fontSize: '0.74rem', fontFamily: "'Inter', sans-serif" }}>
                                    <MapPin size={13} />
                                    <span>{exp.location}</span>
                                </div>
                            </div>

                            {/* Skills pill tags */}
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                                {exp.skills.map((skill, sIdx) => (
                                    <span
                                        key={sIdx}
                                        style={{
                                            padding: '3px 9px',
                                            borderRadius: '8px',
                                            background: 'rgba(0, 0, 0, 0.04)',
                                            border: '1px solid rgba(0, 0, 0, 0.06)',
                                            color: '#444448',
                                            fontFamily: "'Inter', sans-serif",
                                            fontSize: '0.72rem',
                                            fontWeight: 500,
                                        }}
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Core Expertise Chips */}
                <div data-aos="fade-up">
                    <div
                        style={{
                            fontFamily: "'Inter', sans-serif",
                            fontSize: '0.74rem',
                            fontWeight: 600,
                            textTransform: 'uppercase',
                            letterSpacing: '0.06em',
                            color: '#88888c',
                            marginBottom: '10px',
                        }}
                    >
                        Core Skills & Tools
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                        {skills.map((item, idx) => (
                            <div
                                key={idx}
                                data-aos="zoom-in"
                                data-aos-delay={idx * 40}
                                style={{
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: '6px',
                                    padding: '8px 14px',
                                    borderRadius: '100px',
                                    background: '#ffffff',
                                    border: '1px solid rgba(0, 0, 0, 0.09)',
                                    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.03)',
                                    fontFamily: "'Inter', sans-serif",
                                    fontSize: '0.78rem',
                                    fontWeight: 500,
                                    color: '#222224',
                                }}
                            >
                                <CheckCircle2 size={13} color="#cc1100" />
                                <span>{item}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default MobileAbout;
