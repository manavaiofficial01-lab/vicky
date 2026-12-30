import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import CreativeRoleShowcase from './components/CreativeRoleShowcase';
import Works from './components/Works';
import Contact from './components/Contact';
import Tools from './components/Tools';
import Achievements from './components/Achievements';
import MobileApp from './components/mobile/MobileApp';

/* ── Desktop Application Layout (Preserved Exactly As Before) ── */
function DesktopApp() {
  return (
    <div style={{ minHeight: '100vh', position: 'relative', background: '#ffffff', color: '#111111' }}>
      <Navbar />
      <main style={{ position: 'relative', width: '100%' }}>
        <Hero />
        {/* Unified Content Sheet: slides over Hero once, then flows continuously */}
        <div
          style={{
            position: 'relative',
            zIndex: 10,
            background: '#ffffff',
            borderRadius: 'clamp(32px, 5vw, 56px) clamp(32px, 5vw, 56px) 0 0',
            borderTop: '1px solid rgba(0, 0, 0, 0.08)',
            boxShadow: '0 -30px 80px -10px rgba(0, 0, 0, 0.16), 0 -10px 30px rgba(0, 0, 0, 0.08)',
            overflowX: 'clip',
          }}
        >
          <About />
          <CreativeRoleShowcase />
          <Tools />
          <Achievements />
          <Works />
          <Contact />
        </div>
      </main>
    </div>
  );
}

/* ── Main App with Device / Screen Detection ── */
function App() {
  const [isMobile, setIsMobile] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.innerWidth <= 768;
    }
    return false;
  });

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('orientationchange', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('orientationchange', handleResize);
    };
  }, []);

  return isMobile ? <MobileApp /> : <DesktopApp />;
}

export default App;
