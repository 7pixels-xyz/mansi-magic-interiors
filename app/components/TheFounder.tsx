'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

export default function TheFounder() {
    const sectionRef = useRef<HTMLElement>(null);
    const textRef = useRef<HTMLDivElement>(null);
    const imgRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);
        const ctx = gsap.context(() => {
            gsap.fromTo(
                imgRef.current,
                { clipPath: 'inset(100% 0% 0% 0%)' },
                {
                    clipPath: 'inset(0% 0% 0% 0%)',
                    duration: 1.5,
                    ease: 'power3.inOut',
                    scrollTrigger: {
                        trigger: imgRef.current,
                        start: 'top 80%',
                    }
                }
            );

            const lines = textRef.current?.querySelectorAll('.founder-line');
            if (lines) {
                gsap.fromTo(
                    lines,
                    { y: '100%', opacity: 0 },
                    {
                        y: '0%',
                        opacity: 1,
                        stagger: 0.1,
                        duration: 1.2,
                        ease: 'power3.out',
                        scrollTrigger: {
                            trigger: textRef.current,
                            start: 'top 80%',
                        }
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
            }}
        >
            <div className="mobile-grid-1" style={{ maxWidth: '1400px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '40px', alignItems: 'center' }}>

                {/* Image */}
                <div className="mobile-col-span-full" style={{ gridColumn: '1 / 6' }}>
                    <div ref={imgRef} style={{ width: '100%', aspectRatio: '3/4', position: 'relative', overflow: 'hidden' }}>
                        <img
                            src="/images/project_cafe_1783138122322.png"
                            alt="Mansi Pawar"
                            style={{
                                width: '100%',
                                height: '100%',
                                objectFit: 'cover',
                                filter: 'grayscale(100%) contrast(1.2)' // Add artistic edge
                            }}
                        />
                    </div>
                </div>

                {/* Text Content */}
                <div ref={textRef} className="mobile-col-span-full mobile-no-pad" style={{ gridColumn: '7 / 13', paddingLeft: '40px' }}>
                    <div style={{ overflow: 'hidden', marginBottom: '40px' }}>
                        <h2 className="founder-line mobile-text-huge" style={{
                            fontFamily: 'var(--font-serif)',
                            fontSize: 'clamp(48px, 6vw, 100px)',
                            fontWeight: 400,
                            letterSpacing: '-0.02em',
                            lineHeight: 1
                        }}>
                            Mansi Pawar
                        </h2>
                    </div>

                    <div style={{ overflow: 'hidden', marginBottom: '24px' }}>
                        <span className="founder-line" style={{
                            display: 'block',
                            fontFamily: 'var(--font-sans)',
                            fontSize: '11px',
                            letterSpacing: '0.15em',
                            textTransform: 'uppercase',
                            color: 'rgba(247,245,240,0.5)'
                        }}>
                            Principal Designer & Founder
                        </span>
                    </div>

                    <div style={{ overflow: 'hidden', marginBottom: '40px' }}>
                        <p className="founder-line" style={{
                            fontFamily: 'var(--font-serif)',
                            fontSize: '28px',
                            lineHeight: 1.4,
                            color: 'var(--accent)',
                            fontStyle: 'italic'
                        }}>
                            "I don't design rooms. I design the way light moves across a wall at 4 PM, and the feeling you get when you finally walk through your front door."
                        </p>
                    </div>

                    <div style={{ overflow: 'hidden' }}>
                        <p className="founder-line mobile-width-full" style={{
                            fontFamily: 'var(--font-sans)',
                            fontSize: '15px',
                            lineHeight: 1.6,
                            color: 'rgba(247,245,240,0.8)',
                            maxWidth: '500px'
                        }}>
                            Trained in Milan and drawing heavily from Japanese Wabi-Sabi philosophies, Mansi established the studio to counter the excess of modern design. Her work is celebrated for its tactile richness, rigorous restraint, and deeply psychological approach to space planning.
                        </p>
                    </div>
                </div>

            </div>
        </section>
    );
}
