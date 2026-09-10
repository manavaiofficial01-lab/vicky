import React from 'react';
import { motion } from 'framer-motion';
import profileMainImg from '../assets/image-2.png';
import { Briefcase, Calendar, MapPin, CheckCircle2 } from 'lucide-react';

const fadeLeft = {
    hidden: { opacity: 0, x: -50 },
    show: { opacity: 1, x: 0, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] } },
};
const fadeRight = {
    hidden: { opacity: 0, x: 50 },
    show: { opacity: 1, x: 0, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.15 } },
};
const fadeUp = (delay = 0.2) => ({
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1], delay } },
});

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


const About = () => {
    return (
        <motion.section
            id="about"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            style={{
                position: 'sticky',
                top: 0,
                zIndex: 10,
                width: '100%',
                minHeight: '100vh',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                padding: 'clamp(80px, 10vw, 130px) 0',
                background: '#ffffff',
                borderRadius: 'clamp(32px, 5vw, 56px) clamp(32px, 5vw, 56px) 0 0',
                borderTop: '1px solid rgba(0, 0, 0, 0.08)',
                boxShadow: '0 -30px 80px -10px rgba(0, 0, 0, 0.16), 0 -10px 30px rgba(0, 0, 0, 0.08)',
                overflow: 'hidden',
                color: '#111111',
            }}
        >
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap');

                .about-heading {
                    font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
                    font-weight: 600;
                    font-size: clamp(2.4rem, 5.5vw, 4.4rem);
                    line-height: 1.1;
                    color: #111111;
                    margin: 0 0 20px 0;
                    letter-spacing: -0.02em;
                }

                .about-body {
                    font-family: 'Inter', sans-serif;
                    font-size: clamp(0.95rem, 1.2vw, 1.05rem);
                    color: #444446;
                    line-height: 1.65;
                    font-weight: 400;
                    margin-bottom: 24px;
                }

                .about-body strong {
                    font-weight: 600;
                    color: #111111;
                }

                .apple-card {
                    background: rgba(255, 255, 255, 0.85);
                    backdrop-filter: blur(16px);
                    border: 1px solid rgba(0, 0, 0, 0.07);
                    border-radius: 20px;
                    box-shadow: 0 10px 30px -5px rgba(0, 0, 0, 0.05);
                    transition: transform 0.3s ease, box-shadow 0.3s ease;
                }

                .apple-card:hover {
                    transform: translateY(-4px);
                    box-shadow: 0 16px 40px -8px rgba(0, 0, 0, 0.09);
                }

                @media (max-width: 900px) {
                    .about-inner {
                        flex-direction: column-reverse !important;
                        gap: 40px !important;
                    }
                    .about-image-wrap {
                        width: 75% !important;
                        max-width: 360px !important;
                        margin: 0 auto;
                    }
                }
            `}</style>

            {/* Grain texture */}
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

            {/* Ambient subtle glow */}
            <div
                style={{
                    position: 'absolute',
                    top: '20%',
                    right: '-10%',
                    width: '600px',
                    height: '600px',
                    background: 'radial-gradient(circle, rgba(204, 17, 0, 0.06) 0%, transparent 70%)',
                    filter: 'blur(90px)',
                    zIndex: 0,
                    pointerEvents: 'none',
                }}
            />

            <div
                className="about-inner"
                style={{
                    position: 'relative',
                    zIndex: 1,
                    width: '100%',
                    maxWidth: '1200px',
                    margin: '0 auto',
                    padding: '0 clamp(24px, 6vw, 80px)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 'clamp(40px, 6vw, 80px)',
                }}
            >
                {/* ── LEFT: Text + Experience ── */}
                <div style={{ flex: '1 1 52%', maxWidth: '620px' }}>
                    <motion.div
                        variants={fadeLeft}
                        style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '8px',
                            padding: '6px 14px',
                            borderRadius: '100px',
                            background: 'rgba(204, 17, 0, 0.08)',
                            border: '1px solid rgba(204, 17, 0, 0.18)',
                            color: '#cc1100',
                            fontFamily: "'Inter', sans-serif",
                            fontSize: '0.74rem',
                            fontWeight: 500,
                            letterSpacing: '0.06em',
                            textTransform: 'uppercase',
                            marginBottom: '16px',
                        }}
                    >
                        <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#cc1100' }} />
                        <span>Visual Storyteller</span>
                    </motion.div>

                    <motion.h2 variants={fadeLeft} className="about-heading">
                        About <span style={{ color: '#cc1100' }}>Me</span>
                    </motion.h2>

                    <motion.p variants={fadeUp(0.2)} className="about-body">
                        I'm <strong>Modha Vignesh K</strong> — a <strong>Professional Video Editor & Motion Graphic Designer</strong> with{' '}
                        <strong>2+ years of full-time professional experience</strong> crafting high-retention content. From fast-paced social reels to product explainer films, I sculpt raw footage into compelling stories with deliberate pacing, dynamic motion design, and immersive sound.
                    </motion.p>

                    {/* Experience Cards */}
                    <motion.div variants={fadeUp(0.3)} style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '32px' }}>
                        {experiences.map((exp) => (
                            <div
                                key={exp.company}
                                className="apple-card"
                                style={{
                                    padding: '18px 22px',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: '6px',
                                }}
                            >
                                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                        <div
                                            style={{
                                                width: '28px',
                                                height: '28px',
                                                borderRadius: '8px',
                                                background: exp.current ? 'rgba(204, 17, 0, 0.1)' : 'rgba(0, 0, 0, 0.05)',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                            }}
                                        >
                                            <Briefcase size={14} color={exp.current ? '#cc1100' : '#555'} />
                                        </div>
                                        <span style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500, fontSize: '0.98rem', color: '#111111' }}>
                                            {exp.company}
                                        </span>
                                        {exp.current && (
                                            <span
                                                style={{
                                                    fontSize: '0.68rem',
                                                    fontWeight: 500,
                                                    color: '#cc1100',
                                                    background: 'rgba(204, 17, 0, 0.08)',
                                                    padding: '2px 8px',
                                                    borderRadius: '100px',
                                                }}
                                            >
                                                Current
                                            </span>
                                        )}
                                    </div>

                                    <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '0.78rem', color: '#66666a', fontWeight: 400 }}>
                                        {exp.period}
                                    </span>
                                </div>

                                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px', paddingLeft: '36px' }}>
                                    <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '0.85rem', color: '#333336', fontWeight: 400 }}>
                                        {exp.role}
                                    </span>
                                    <span style={{ fontFamily: "'Inter', sans-serif", fontSize: '0.74rem', color: '#88888c' }}>
                                        {exp.location}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </motion.div>

                </div>

                {/* ── RIGHT: Photo Showcase with Apple Polish ── */}
                <motion.div
                    variants={fadeRight}
                    className="about-image-wrap"
                    style={{
                        flex: '0 0 auto',
                        width: 'clamp(260px, 34vw, 420px)',
                        aspectRatio: '3/4',
                        position: 'relative',
                        borderRadius: '28px',
                        overflow: 'hidden',
                        background: '#ffffff',
                        border: '1px solid rgba(0, 0, 0, 0.08)',
                        boxShadow: '0 25px 60px -15px rgba(0, 0, 0, 0.15), 0 8px 24px rgba(0, 0, 0, 0.06)',
                    }}
                >
                    <img
                        src={profileMainImg}
                        alt="Modha Vignesh K"
                        style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                            objectPosition: 'top center',
                            display: 'block',
                            filter: 'contrast(1.05) brightness(0.98)',
                        }}
                    />

                    {/* Subtle bottom gradient for image caption */}
                    <div
                        style={{
                            position: 'absolute',
                            bottom: 0,
                            left: 0,
                            right: 0,
                            padding: '30px 20px 18px',
                            background: 'linear-gradient(180deg, transparent 0%, rgba(0, 0, 0, 0.65) 100%)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            color: '#ffffff',
                        }}
                    >
                        <div>
                            <div style={{ fontFamily: "'Inter', sans-serif", fontSize: '0.88rem', fontWeight: 600 }}>
                                Modha Vignesh K
                            </div>
                            <div style={{ fontFamily: "'Inter', sans-serif", fontSize: '0.72rem', color: 'rgba(255, 255, 255, 0.8)' }}>
                                Video Editor & Motion Designer
                            </div>
                        </div>

                        <div
                            style={{
                                width: '28px',
                                height: '28px',
                                borderRadius: '50%',
                                background: 'rgba(255, 255, 255, 0.2)',
                                backdropFilter: 'blur(8px)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                            }}
                        >
                            <CheckCircle2 size={16} color="#ffffff" />
                        </div>
                    </div>
                </motion.div>
            </div>
        </motion.section>
    );
};

export default About;
