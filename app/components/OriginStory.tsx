'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

export default function OriginStory() {
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);

        const ctx = gsap.context(() => {
            const lines = sectionRef.current?.querySelectorAll('.origin-line');
            if (lines && lines.length > 0) {
                gsap.fromTo(
                    lines,
                    { y: '100%', opacity: 0 },
                    {
                        y: '0%',
                        opacity: 1,
                        stagger: 0.15,
                        duration: 1.6,
                        ease: 'power4.out',
                        scrollTrigger: {
                            trigger: sectionRef.current,
                            start: 'top 70%',
                        },
                    }
                );
            }

            const paragraph = sectionRef.current?.querySelector('.origin-paragraph');
            if (paragraph) {
                gsap.fromTo(
                    paragraph,
                    { y: 30, opacity: 0 },
                    {
                        y: 0,
                        opacity: 1,
                        duration: 1.2,
                        ease: 'power3.out',
                        scrollTrigger: {
                            trigger: paragraph,
                            start: 'top 85%',
                        },
                    }
                );
            }
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={sectionRef}
            className="mobile-pad mobile-pad-y-lg"
            style={{
                position: 'relative',
                padding: '200px 80px',
                background: '#1A1A1A',
                color: '#F7F5F0',
                maxWidth: '1400px',
                margin: '0 auto',
            }}
        >
            <div className="mobile-grid-1" style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '40px' }}>

                {/* Huge Typographic Statement */}
                <div className="mobile-col-span-full" style={{ gridColumn: '1 / 10' }}>
                    <h2
                        className="mobile-text-huge"
                        style={{
                            fontFamily: 'var(--font-serif)',
                            fontSize: 'clamp(48px, 7vw, 120px)',
                            fontWeight: 400,
                            lineHeight: 1.05,
                            letterSpacing: '-0.02em',
                        }}
                    >
                        <span style={{ display: 'block', overflow: 'hidden' }}>
                            <span className="origin-line" style={{ display: 'block' }}>We find silence</span>
                        </span>
                        <span style={{ display: 'block', overflow: 'hidden' }}>
                            <span className="origin-line" style={{ display: 'block' }}>
                                in the <em style={{ fontStyle: 'italic', color: 'rgba(247,245,240,0.5)' }}>noise</em> of the city.
                            </span>
                        </span>
                        <span style={{ display: 'block', overflow: 'hidden' }}>
                            <span className="origin-line" style={{ display: 'block' }}>We build sanctuaries</span>
                        </span>
                        <span style={{ display: 'block', overflow: 'hidden' }}>
                            <span className="origin-line" style={{ display: 'block' }}>for the human spirit.</span>
                        </span>
                    </h2>
                </div>

                {/* Sub-narrative block */}
                <div className="mobile-col-span-full" style={{ gridColumn: '7 / 12', marginTop: '100px' }}>
                    <div className="origin-paragraph mobile-width-full" style={{ maxWidth: '400px' }}>
                        <span style={{
                            display: 'block',
                            fontFamily: 'var(--font-sans)',
                            fontSize: '11px',
                            letterSpacing: '0.15em',
                            textTransform: 'uppercase',
                            color: 'rgba(247,245,240,0.5)',
                            marginBottom: '24px'
                        }}>
                            01 — The Origin
                        </span>
                        <p style={{
                            fontFamily: 'var(--font-serif)',
                            fontSize: '22px',
                            lineHeight: 1.5,
                            color: '#F7F5F0',
                            opacity: 0.9
                        }}>
                            Every project begins with a conversation between light, material, and memory. We do not impose a style; we uncover the emotional resonance of the architecture and the people who will inhabit it. It is an exercise in subtraction — removing the non-essential until only poetry remains.
                        </p>
                    </div>
                </div>

            </div>

            {/* Decorative structural line */}
            <div className="mobile-no-pad" style={{
                position: 'absolute',
                bottom: 0,
                left: '80px',
                right: '80px',
                height: '1px',
                background: 'rgba(247,245,240,0.1)'
            }} />
        </section>
    );
}
