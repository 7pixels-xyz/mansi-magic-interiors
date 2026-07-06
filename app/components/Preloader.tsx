'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';

export default function Preloader() {
    const [progress, setProgress] = useState(0);
    const [isLoading, setIsLoading] = useState(true);
    const percentRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        // Prevent scroll natively while preloader is active, rather than strictly deleting Lenis.
        document.body.style.overflow = 'hidden';
        window.scrollTo(0, 0);

        let currentProgress = 0;

        // Simulate loading time (in a real app, this waits for critical assets)
        const updateProgress = () => {
            currentProgress += Math.random() * 2.5;
            if (currentProgress > 100) currentProgress = 100;
            setProgress(Math.floor(currentProgress));

            if (currentProgress < 100) {
                requestAnimationFrame(updateProgress);
            } else {
                // Done loading
                setTimeout(() => {
                    setIsLoading(false);
                    document.body.style.overflow = '';
                }, 500); // Hold at 100% for a beat
            }
        };

        requestAnimationFrame(updateProgress);
    }, []);

    return (
        <AnimatePresence>
            {isLoading && (
                <motion.div
                    key="preloader"
                    initial={{ y: 0 }}
                    exit={{ y: '-100vh' }}
                    transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
                    style={{
                        position: 'fixed',
                        inset: 0,
                        zIndex: 9999,
                        background: '#1A1A1A',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'flex-end',
                        padding: '60px',
                        pointerEvents: 'all'
                    }}
                >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>

                        {/* Left: Philosophical text */}
                        <div style={{ overflow: 'hidden' }}>
                            <motion.p
                                initial={{ y: '100%' }}
                                animate={{ y: 0 }}
                                transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
                                style={{
                                    fontFamily: 'var(--font-sans)',
                                    fontSize: '11px',
                                    letterSpacing: '0.15em',
                                    textTransform: 'uppercase',
                                    color: 'rgba(255,255,255,0.5)',
                                    maxWidth: '220px',
                                    lineHeight: 1.6
                                }}
                            >
                                Architecture is the learned game, correct and magnificent, of forms assembled in the light.
                            </motion.p>
                        </div>

                        {/* Right: Massive Number */}
                        <div style={{
                            fontFamily: 'var(--font-serif)',
                            fontSize: 'clamp(80px, 20vw, 280px)',
                            lineHeight: 0.8,
                            fontWeight: 400,
                            color: '#F7F5F0',
                            letterSpacing: '-0.02em'
                        }}>
                            {progress}
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
