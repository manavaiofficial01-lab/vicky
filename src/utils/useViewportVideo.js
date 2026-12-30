import { useEffect } from 'react';

export const getPreviewVideoSrc = (src) => (src.includes('#') ? src : `${src}#t=0.1`);

/**
 * Play a preview video only while its card is inside the viewport and no modal is open.
 */
export const useViewportVideo = (
    containerRef,
    videoRef,
    { enabled = true, paused = false, threshold = 0.15, rootMargin = '40px' } = {}
) => {
    useEffect(() => {
        const video = videoRef.current;
        const container = containerRef.current;
        if (!video || !container) return;

        if (!enabled || paused) {
            if (!video.paused) video.pause();
            return;
        }

        let isVisible = false;

        const syncPlayback = () => {
            const el = videoRef.current;
            if (!el) return;
            if (isVisible && !paused && !document.hidden) {
                el.play().catch(() => {});
            } else if (!el.paused) {
                el.pause();
            }
        };

        const observer = new IntersectionObserver(
            ([entry]) => {
                isVisible = entry.isIntersecting;
                syncPlayback();
            },
            { threshold, rootMargin }
        );

        observer.observe(container);
        document.addEventListener('visibilitychange', syncPlayback);

        return () => {
            observer.disconnect();
            document.removeEventListener('visibilitychange', syncPlayback);
            if (!video.paused) video.pause();
        };
    }, [containerRef, videoRef, enabled, paused, threshold, rootMargin]);
};
