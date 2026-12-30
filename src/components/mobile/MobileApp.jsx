import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import MobileNavbar from './MobileNavbar';
import MobileHero from './MobileHero';
import MobileAbout from './MobileAbout';
import CreativeRoleShowcase from '../CreativeRoleShowcase';
import MobileTools from './MobileTools';
import Achievements from '../Achievements';
import MobileWorks from './MobileWorks';
import MobileContact from './MobileContact';

const MobileApp = () => {
    useEffect(() => {
        AOS.init({
            duration: 550,
            easing: 'ease-out-cubic',
            once: true,
            offset: 40,
        });

        const refreshTimer = setTimeout(() => {
            AOS.refresh();
        }, 400);

        return () => clearTimeout(refreshTimer);
    }, []);

    return (
        <div
            className="mobile-root"
            style={{
                minHeight: '100vh',
                width: '100%',
                position: 'relative',
                background: '#ffffff',
                color: '#111111',
                overflowX: 'clip',
            }}
        >
            <MobileNavbar />
            <main style={{ position: 'relative', width: '100%', overflowX: 'clip' }}>
                <MobileHero />
                {/* Unified Content Sheet: slides over Hero once, then flows continuously */}
                <div
                    style={{
                        position: 'relative',
                        zIndex: 10,
                        background: '#ffffff',
                        borderRadius: '28px 28px 0 0',
                        borderTop: '1px solid rgba(0, 0, 0, 0.08)',
                        boxShadow: '0 -20px 60px -10px rgba(0, 0, 0, 0.14)',
                        overflowX: 'clip',
                    }}
                >
                    <MobileAbout />
                    <CreativeRoleShowcase isMobile />
                    <MobileTools />
                    <Achievements isMobile />
                    <MobileWorks />
                    <MobileContact />
                </div>
            </main>
        </div>
    );
};

export default MobileApp;
