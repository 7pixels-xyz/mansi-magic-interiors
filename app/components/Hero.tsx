'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

const HERO_IMAGE = '/images/hero_interior_1783137984570.png';

export default function Hero() {
    const sectionRef = useRef<HTMLElement>(null);
    const headlineRef = useRef<HTMLDivElement>(null);
    const sublineRef = useRef<HTMLDivElement>(null);
    const scrollHintRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);
        const ctx = gsap.context(() => {
            const words = headlineRef.current?.querySelectorAll('.word-span');
            if (words && words.length > 0) {
                gsap.fromTo(
                    Array.from(words),
                    { y: '110%', opacity: 0 },
                    {
                        y: '0%',
                        opacity: 1,
                        stagger: 0.08,
                        duration: 1.4,
                        ease: 'power4.out',
                        delay: 0.6,
                    }
                );
            }
            if (sublineRef.current) {
                gsap.fromTo(
                    sublineRef.current,
                    { opacity: 0, y: 20 },
                    { opacity: 1, y: 0, duration: 1.2, ease: 'power3.out', delay: 1.4 }
                );
            }
            if (scrollHintRef.current) {
                gsap.fromTo(
                    scrollHintRef.current,
                    { opacity: 0 },
                    { opacity: 1, duration: 1, delay: 2 }
                );
            }
            const heroImg = sectionRef.current?.querySelector('img');
            if (heroImg) {
                gsap.to(heroImg, {
                    yPercent: 15,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: 'top top',
                        end: 'bottom top',
                        scrub: true,
                    },
                });
            }
            if (headlineRef.current) {
                gsap.to(headlineRef.current, {
                    opacity: 0,
                    y: -60,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: '60% top',
                        end: 'bottom top',
                        scrub: true,
                    },
                });
            }
        }, sectionRef);
        return () => ctx.revert();
    }, []);

    const headline = ['Timeless', 'Architecture', '&', 'Design'];

    return (
        <section
            ref={sectionRef}
            style={{
                position: 'relative',
                height: '100vh',
                overflow: 'hidden',
                display: 'flex',
                alignItems: 'flex-end',
            }}
        >
            <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
                <img
                    src={HERO_IMAGE}
                    alt="Magical Interiors Hero"
                    style={{
                        width: '100%',
                        height: '115%',
                        objectFit: 'cover',
                        objectPosition: 'center',
                        display: 'block',
                        transform: 'translateZ(0)',
                        willChange: 'transform',
                    }}
                />
                <div
                    style={{
                        position: 'absolute',
                        inset: 0,
                        background: 'linear-gradient(to top, rgba(26,26,26,0.8) 0%, rgba(26,26,26,0.2) 40%, transparent 70%)',
                    }}
                />
            </div>
            <div style={{ position: 'relative', zIndex: 1, padding: '0 80px 80px', width: '100%' }}>
                <div ref={headlineRef}>
                    <h1
                        style={{
                            fontFamily: 'var(--font-serif)',
                            fontSize: 'clamp(52px, 8.5vw, 130px)',
                            fontWeight: 400,
                            color: '#F7F5F0',
                            lineHeight: 1.0,
                            letterSpacing: '-0.02em',
                            marginBottom: '28px',
                            maxWidth: '80vw',
                        }}
                    >
                        {headline.map((word, i) => (
                            <span key={i} style={{ display: 'inline-block', overflow: 'hidden', marginRight: '0.25em', verticalAlign: 'bottom' }}>
                                <span className="word-span" style={{ display: 'inline-block' }}>{word}</span>
                            </span>
                        ))}
                    </h1>
                </div>
                <div ref={sublineRef} style={{ display: 'flex', alignItems: 'center', gap: '32px', opacity: 0 }}>
                    <div style={{ fontFamily: 'var(--font-sans)', fontSize: '12px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(247,245,240,0.7)' }}>
                        Magical Interiors by Mansi Pawar
                    </div>
                    <div style={{ width: '60px', height: '1px', background: 'rgba(247,245,240,0.4)' }} />
                    <div style={{ fontFamily: 'var(--font-sans)', fontSize: '12px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(247,245,240,0.5)' }}>
                        Pune, India
                    </div>
                </div>
            </div>
            <div
                ref={scrollHintRef}
                style={{
                    position: 'absolute',
                    bottom: '40px',
                    right: '60px',
                    zIndex: 1,
                    opacity: 0,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '12px',
                }}
            >
                <div style={{ fontFamily: 'var(--font-sans)', fontSize: '9px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(247,245,240,0.5)', writingMode: 'vertical-rl' }}>Scroll</div>
                <div style={{ width: '1px', height: '50px', background: 'rgba(247,245,240,0.3)', animation: 'scrollLine 2s ease-in-out infinite' }} />
            </div>
            <style>{`
        @keyframes scrollLine {
          0%   { transform: scaleY(0); transform-origin: top; }
          50%  { transform: scaleY(1); transform-origin: top; }
          51%  { transform: scaleY(1); transform-origin: bottom; }
          100% { transform: scaleY(0); transform-origin: bottom; }
        }
      `}</style>
        </section>
    );
}
