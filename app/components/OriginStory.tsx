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
            className="px-6 py-24 md:px-20 md:py-48"
            style={{
                position: 'relative',
                background: '#1A1A1A',
                color: '#F7F5F0',
                maxWidth: '1400px',
                margin: '0 auto',
            }}
        >
            <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-10">

                {/* Huge Typographic Statement */}
                <div className="md:col-span-9">
                    <h2
                        style={{
                            fontFamily: 'var(--font-serif)',
                            fontSize: 'clamp(48px, 7vw, 120px)',
                            fontWeight: 400,
                            lineHeight: 1.05,
                            letterSpacing: '-0.02em',
                        }}
                    >
                        <span className="block overflow-hidden">
                            <span className="origin-line block">We find silence</span>
                        </span>
                        <span className="block overflow-hidden">
                            <span className="origin-line block">
                                in the <em style={{ fontStyle: 'italic', color: 'rgba(247,245,240,0.5)' }}>noise</em> of the city.
                            </span>
                        </span>
                        <span className="block overflow-hidden">
                            <span className="origin-line block">We build sanctuaries</span>
                        </span>
                        <span className="block overflow-hidden">
                            <span className="origin-line block">for the human spirit.</span>
                        </span>
                    </h2>
                </div>

                {/* Sub-narrative block */}
                <div className="md:col-start-7 md:col-span-5 mt-16 md:mt-24">
                    <div className="origin-paragraph max-w-full md:max-w-[400px]">
                        <span className="block mb-6" style={{
                            fontFamily: 'var(--font-sans)',
                            fontSize: '11px',
                            letterSpacing: '0.15em',
                            textTransform: 'uppercase',
                            color: 'rgba(247,245,240,0.5)',
                        }}>
                            01 — The Origin
                        </span>
                        <p style={{
                            fontFamily: 'var(--font-serif)',
                            fontSize: 'clamp(18px, 2vw, 22px)',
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
            <div className="absolute bottom-0 left-6 right-6 md:left-20 md:right-20 h-px" style={{
                background: 'rgba(247,245,240,0.1)'
            }} />
        </section>
    );
}
