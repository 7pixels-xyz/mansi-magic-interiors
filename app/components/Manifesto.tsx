'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

export default function Manifesto() {
    const sectionRef = useRef<HTMLElement>(null);
    const toggleRef = useRef<HTMLButtonElement>(null);
    const gridRef = useRef<HTMLDivElement>(null);
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);
        const ctx = gsap.context(() => {
            const spans = sectionRef.current?.querySelectorAll('.manifest-line');
            if (spans && spans.length > 0) {
                gsap.fromTo(
                    spans,
                    { y: '100%', opacity: 0 },
                    {
                        y: '0%',
                        opacity: 1,
                        stagger: 0.12,
                        duration: 1.4,
                        ease: 'power4.out',
                        scrollTrigger: {
                            trigger: sectionRef.current,
                            start: 'top 75%',
                        },
                    }
                );
            }
        }, sectionRef);
        return () => ctx.revert();
    }, []);

    const handleToggle = () => {
        const grid = gridRef.current;
        if (!grid) return;
        if (!isOpen) {
            setIsOpen(true);
            gsap.fromTo(
                grid,
                { height: 0, opacity: 0 },
                { height: 'auto', opacity: 1, duration: 0.7, ease: 'power3.out' }
            );
            gsap.fromTo(
                grid.querySelectorAll('.toggle-item'),
                { y: 30, opacity: 0 },
                { y: 0, opacity: 1, stagger: 0.1, duration: 0.6, ease: 'power3.out', delay: 0.1 }
            );
        } else {
            gsap.to(grid, {
                height: 0,
                opacity: 0,
                duration: 0.5,
                ease: 'power3.in',
                onComplete: () => setIsOpen(false),
            });
        }
    };

    const images = [
        { label: 'Warmth & Texture', src: '/images/manifesto_1_1783138073310.png', fallback: '#c4a47c' },
        { label: 'Form & Space', src: '/images/manifesto_2_1783138082888.png', fallback: '#b8956b' },
        { label: 'Light & Shadow', src: '/images/manifesto_3_1783138092559.png', fallback: '#a08060' },
    ];

    return (
        <section
            ref={sectionRef}
            id="studio"
            className="mobile-pad mobile-pad-y-lg"
            style={{
                padding: '160px 80px',
                background: 'var(--bg-primary)',
                maxWidth: '1400px',
                margin: '0 auto',
            }}
        >
            <div style={{ marginBottom: '48px', overflow: 'hidden' }}>
                <span className="manifest-line text-label" style={{ color: 'var(--text-secondary)', display: 'block', marginBottom: '48px' }}>
                    ✦ Our Philosophy
                </span>
            </div>
            <p
                style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: 'clamp(24px, 3.5vw, 48px)',
                    fontWeight: 400,
                    lineHeight: 1.45,
                    color: 'var(--text-primary)',
                    maxWidth: '900px',
                }}
            >
                <span style={{ display: 'block', marginBottom: '0.2em', overflow: 'hidden' }}>
                    <span className="manifest-line" style={{ display: 'block' }}>
                        Magical Interiors by Mansi Pawar is a Pune-based studio
                    </span>
                </span>
                <span style={{ display: 'block', marginBottom: '0.2em', overflow: 'hidden' }}>
                    <span className="manifest-line" style={{ display: 'block' }}>
                        creating <em style={{ fontStyle: 'italic', color: 'var(--accent)' }}>timeless interior design</em> — curated with intention,
                    </span>
                </span>
                <span style={{ display: 'block', marginBottom: '0.2em', overflow: 'hidden' }}>
                    <span className="manifest-line" style={{ display: 'block' }}>
                        built with craft, and inspired by a focus on{' '}
                        <button
                            ref={toggleRef}
                            onClick={handleToggle}
                            data-cursor
                            style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '8px',
                                fontFamily: 'var(--font-serif)',
                                fontSize: 'inherit',
                                fontStyle: 'italic',
                                fontWeight: 500,
                                color: 'var(--bg-primary)',
                                background: 'var(--text-primary)',
                                border: 'none',
                                borderRadius: '100px',
                                padding: '4px 20px 6px',
                                lineHeight: 1.4,
                                cursor: 'none',
                                transition: 'background 0.3s',
                            }}
                            onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--accent)')}
                            onMouseLeave={(e) => (e.currentTarget.style.background = 'var(--text-primary)')}
                        >
                            {isOpen ? 'less →' : 'the art of living well ↓'}
                        </button>
                    </span>
                </span>
                <span style={{ display: 'block', marginBottom: '0.2em', overflow: 'hidden' }}>
                    <span className="manifest-line" style={{ display: 'block' }}>
                        — spaces that whisper luxury without raising their voice.
                    </span>
                </span>
            </p>

            {/* Toggle grid */}
            <div ref={gridRef} style={{ height: 0, overflow: 'hidden', marginTop: '60px' }}>
                <div className="mobile-grid-1" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }}>
                    {images.map((item, i) => (
                        <div
                            key={i}
                            className="toggle-item"
                            style={{
                                borderRadius: '8px',
                                overflow: 'hidden',
                                aspectRatio: '4/3',
                                position: 'relative',
                                background: item.fallback,
                            }}
                        >
                            <img
                                src={item.src}
                                alt={item.label}
                                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                            />
                            <div
                                style={{
                                    position: 'absolute',
                                    bottom: 0,
                                    left: 0,
                                    right: 0,
                                    padding: '20px',
                                    background: 'linear-gradient(to top, rgba(0,0,0,0.5) 0%, transparent 100%)',
                                }}
                            >
                                <span
                                    style={{
                                        fontFamily: 'var(--font-sans)',
                                        fontSize: '10px',
                                        letterSpacing: '0.18em',
                                        textTransform: 'uppercase',
                                        color: 'rgba(255,255,255,0.85)',
                                    }}
                                >
                                    {item.label}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
