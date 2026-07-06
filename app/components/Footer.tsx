'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

const FOOTER_BG = '/images/project_pent_1783138112832.png';

export default function Footer() {
    const sectionRef = useRef<HTMLElement>(null);
    const bgRef = useRef<HTMLImageElement>(null);
    const textRef = useRef<HTMLDivElement>(null);
    const linksRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);

        const ctx = gsap.context(() => {
            // Parallax for the background image
            if (bgRef.current) {
                gsap.fromTo(
                    bgRef.current,
                    { yPercent: -20, scale: 1.1 },
                    {
                        yPercent: 20,
                        scale: 1,
                        ease: 'none',
                        scrollTrigger: {
                            trigger: sectionRef.current,
                            start: 'top bottom',
                            end: 'bottom top',
                            scrub: true,
                        },
                    }
                );
            }

            // Fade up and stagger the links
            if (linksRef.current) {
                gsap.fromTo(
                    linksRef.current.children,
                    { opacity: 0, y: 30 },
                    {
                        opacity: 1,
                        y: 0,
                        stagger: 0.1,
                        duration: 1,
                        ease: 'power3.out',
                        scrollTrigger: {
                            trigger: sectionRef.current,
                            start: 'top 80%',
                        },
                    }
                );
            }

            // Parallax the main text slightly up
            if (textRef.current) {
                gsap.fromTo(
                    textRef.current,
                    { y: 100 },
                    {
                        y: 0,
                        ease: 'power3.out',
                        scrollTrigger: {
                            trigger: sectionRef.current,
                            start: 'top 70%',
                            end: 'bottom bottom',
                            scrub: 1.5,
                        },
                    }
                );
            }
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <footer
            ref={sectionRef}
            className="mobile-pad mobile-pad-y-lg mobile-stack"
            style={{
                position: 'relative',
                height: '100vh',
                overflow: 'hidden',
                background: '#1A1A1A',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
            }}
        >
            {/* Background Image Layer */}
            <div className="mobile-width-full" style={{ position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none', overflow: 'hidden' }}>
                <img
                    ref={bgRef}
                    src={FOOTER_BG}
                    alt="Cinematic Footer Background"
                    style={{
                        width: '100%',
                        height: '120%',
                        objectFit: 'cover',
                        display: 'block',
                        position: 'absolute',
                        top: '-10%',
                        willChange: 'transform',
                    }}
                />
                {/* Very dark gradient overlay so text stays readable, with a vignette feel */}
                <div
                    style={{
                        position: 'absolute',
                        inset: 0,
                        background: 'linear-gradient(to bottom, rgba(26,26,26,0.95) 0%, rgba(26,26,26,0.8) 50%, rgba(26,26,26,1) 100%)',
                    }}
                />
            </div>

            {/* Top Links Content */}
            <div
                className="mobile-grid-1 mobile-no-pad"
                style={{
                    position: 'relative',
                    zIndex: 1,
                    padding: '80px',
                    display: 'grid',
                    gridTemplateColumns: 'repeat(3, 1fr)',
                    gap: '40px',
                    color: 'var(--bg-primary)',
                }}
            >
                <div ref={linksRef} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <span style={{ fontFamily: 'var(--font-sans)', fontSize: '11px', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'rgba(247,245,240,0.5)', marginBottom: '12px' }}>
                        Socials
                    </span>
                    {['Instagram', 'Pinterest', 'LinkedIn', 'Journal'].map((link) => (
                        <a key={link} href="#" data-cursor style={{ fontFamily: 'var(--font-sans)', fontSize: '14px', color: '#F7F5F0', textDecoration: 'none', position: 'relative', width: 'fit-content', opacity: 0.8, transition: 'opacity 0.3s' }} onMouseEnter={(e) => (e.currentTarget.style.opacity = '1')} onMouseLeave={(e) => (e.currentTarget.style.opacity = '0.8')}>
                            {link}
                        </a>
                    ))}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <span style={{ fontFamily: 'var(--font-sans)', fontSize: '11px', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'rgba(247,245,240,0.5)', marginBottom: '12px' }}>
                        Studio
                    </span>
                    <p style={{ fontFamily: 'var(--font-sans)', fontSize: '14px', color: 'rgba(247,245,240,0.8)', lineHeight: 1.6, maxWidth: '240px' }}>
                        Level 4, The Pavilion<br />
                        Senapati Bapat Road<br />
                        Pune, Maharashtra 411016
                    </p>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <span style={{ fontFamily: 'var(--font-sans)', fontSize: '11px', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'rgba(247,245,240,0.5)', marginBottom: '12px' }}>
                        Inquiries
                    </span>
                    <a href="mailto:hello@mansipawar.com" data-cursor style={{ fontFamily: 'var(--font-serif)', fontSize: '24px', fontStyle: 'italic', color: '#F7F5F0', textDecoration: 'none', transition: 'color 0.3s' }} onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--accent)')} onMouseLeave={(e) => (e.currentTarget.style.color = '#F7F5F0')}>
                        hello@mansipawar.com
                    </a>
                </div>
            </div>

            {/* Massive Typographic Anchor */}
            <div className="mobile-no-pad" style={{ position: 'relative', zIndex: 1, padding: '0 40px 20px', textAlign: 'center', pointerEvents: 'none' }}>
                <div
                    ref={textRef}
                    className="mobile-text-huge"
                    style={{
                        fontFamily: 'var(--font-serif)',
                        fontSize: 'clamp(80px, 15vw, 260px)',
                        fontWeight: 400,
                        letterSpacing: '-0.02em',
                        color: '#F7F5F0',
                        lineHeight: 0.8,
                        mixBlendMode: 'overlay', // Gives a subtle transparent punch-through effect with the dark background
                        opacity: 0.9,
                    }}
                >
                    MANSI PAWAR
                </div>
                <div className="mobile-stack" style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-sans)', fontSize: '10px', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'rgba(247,245,240,0.4)', marginTop: '20px', padding: '0 40px' }}>
                    <span>© {new Date().getFullYear()} Magical Interiors</span>
                    <span>Designed with Intention</span>
                </div>
            </div>
        </footer>
    );
}
