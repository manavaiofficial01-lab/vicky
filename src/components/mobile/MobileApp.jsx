import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import MobileNavbar from './MobileNavbar';
import MobileHero from './MobileHero';
import MobileAbout from './MobileAbout';
import MobileTools from './MobileTools';
import MobileWorks from './MobileWorks';
import MobileContact from './MobileContact';

const MobileApp = () => {
    useEffect(() => {
        AOS.init({
            duration: 750,
            easing: 'ease-out-cubic',
            once: false,
            offset: 60,
            delay: 40,
        });

        const refreshTimer = setTimeout(() => {
            AOS.refresh();
        }, 500);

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
                overflowX: 'hidden',
            }}
        >
            <MobileNavbar />
            <main style={{ position: 'relative', width: '100%', overflowX: 'hidden' }}>
                <MobileHero />
                <MobileAbout />
                <MobileTools />
                <MobileWorks />
                <MobileContact />
            </main>
        </div>
    );
};

export default MobileApp;
