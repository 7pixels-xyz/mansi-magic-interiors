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
            className="py-24 px-6 md:py-48 md:px-20"
            style={{
                position: 'relative',
                background: '#1A1A1A',
                color: '#F7F5F0',
            }}
        >
            <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-10 items-center">

                {/* Image */}
                <div className="md:col-span-5 order-1 md:order-1">
                    <div ref={imgRef} className="w-full relative overflow-hidden" style={{ aspectRatio: '3/4' }}>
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
                <div ref={textRef} className="md:col-start-7 md:col-span-6 md:pl-10 order-2 md:order-2 mt-8 md:mt-0">
                    <div className="overflow-hidden mb-10">
                        <h2 className="founder-line" style={{
                            fontFamily: 'var(--font-serif)',
                            fontSize: 'clamp(48px, 6vw, 100px)',
                            fontWeight: 400,
                            letterSpacing: '-0.02em',
                            lineHeight: 1
                        }}>
                            Mansi Pawar
                        </h2>
                    </div>

                    <div className="overflow-hidden mb-6">
                        <span className="founder-line block" style={{
                            fontFamily: 'var(--font-sans)',
                            fontSize: '11px',
                            letterSpacing: '0.15em',
                            textTransform: 'uppercase',
                            color: 'rgba(247,245,240,0.5)'
                        }}>
                            Principal Designer & Founder
                        </span>
                    </div>

                    <div className="overflow-hidden mb-10">
                        <p className="founder-line" style={{
                            fontFamily: 'var(--font-serif)',
                            fontSize: 'clamp(20px, 2.5vw, 28px)',
                            lineHeight: 1.4,
                            color: 'var(--accent)',
                            fontStyle: 'italic'
                        }}>
                            "I don't design rooms. I design the way light moves across a wall at 4 PM, and the feeling you get when you finally walk through your front door."
                        </p>
                    </div>

                    <div className="overflow-hidden">
                        <p className="founder-line max-w-full md:max-w-[500px]" style={{
                            fontFamily: 'var(--font-sans)',
                            fontSize: '15px',
                            lineHeight: 1.6,
                            color: 'rgba(247,245,240,0.8)',
                        }}>
                            Trained in Milan and drawing heavily from Japanese Wabi-Sabi philosophies, Mansi established the studio to counter the excess of modern design. Her work is celebrated for its tactile richness, rigorous restraint, and deeply psychological approach to space planning.
                        </p>
                    </div>
                </div>

            </div>
        </section>
    );
}
