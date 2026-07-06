'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

const STEPS = [
    {
        num: '01',
        title: 'Observation',
        text: 'Before we draw a single line, we listen. We observe the quality of natural light, the structural bones of the space, and the daily rituals of our clients.',
        image: '/images/manifesto_2_1783138082888.png'
    },
    {
        num: '02',
        title: 'Subtraction',
        text: 'Luxury is the absence of vulgarity. We strip away the superfluous, reducing the design to its most essential, pure forms, allowing materials to speak.',
        image: '/images/hero_interior_1783137984570.png'
    },
    {
        num: '03',
        title: 'Realization',
        text: 'The execution is rigorous. From the precise veining of natural stone to the bespoke joinery of aged oak, every detail is crafted with maniacal precision.',
        image: '/images/project_min_1783138102546.png'
    }
];

export default function TheCraft() {
    const sectionRef = useRef<HTMLElement>(null);
    const lineRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);

        const ctx = gsap.context(() => {
            // Animate the vertical timeline line
            gsap.fromTo(
                lineRef.current,
                { scaleY: 0 },
                {
                    scaleY: 1,
                    transformOrigin: 'top center',
                    ease: 'none',
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: 'top 50%',
                        end: 'bottom 80%',
                        scrub: true,
                    }
                }
            );

            // Animate each step
            const steps = gsap.utils.toArray('.craft-step');
            steps.forEach((step: any) => {
                gsap.fromTo(
                    step,
                    { y: 50, opacity: 0 },
                    {
                        y: 0,
                        opacity: 1,
                        duration: 1.2,
                        ease: 'power3.out',
                        scrollTrigger: {
                            trigger: step,
                            start: 'top 80%',
                        }
                    }
                );

                // Parallax the image inside the step
                const img = step.querySelector('img');
                if (img) {
                    gsap.fromTo(
                        img,
                        { yPercent: -15, scale: 1.1 },
                        {
                            yPercent: 15,
                            scale: 1,
                            ease: 'none',
                            scrollTrigger: {
                                trigger: step,
                                start: 'top bottom',
                                end: 'bottom top',
                                scrub: true,
                            }
                        }
                    );
                }
            });

        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={sectionRef}
            className="mobile-pad mobile-pad-y-lg"
            style={{
                position: 'relative',
                padding: '160px 80px',
                background: '#F7F5F0',
                color: '#1A1A1A',
            }}
        >
            <div style={{ maxWidth: '1400px', margin: '0 auto', position: 'relative' }}>

                {/* Title */}
                <div style={{ marginBottom: '160px', textAlign: 'center' }}>
                    <h2
                        className="mobile-text-large"
                        style={{
                            fontFamily: 'var(--font-serif)',
                            fontSize: 'clamp(40px, 5vw, 80px)',
                            fontWeight: 400,
                            letterSpacing: '-0.02em',
                        }}
                    >
                        The Process of <em style={{ fontStyle: 'italic', color: '#a08060' }}>Refinement</em>
                    </h2>
                </div>

                {/* Timeline Container */}
                <div className="mobile-stack" style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: '160px' }}>

                    {/* Center Timeline Line */}
                    <div className="mobile-hide" style={{
                        position: 'absolute',
                        top: 0,
                        bottom: 0,
                        left: '50%',
                        width: '1px',
                        background: 'rgba(26,26,26,0.1)',
                        transform: 'translateX(-50%)'
                    }}>
                        <div ref={lineRef} style={{ width: '100%', height: '100%', background: '#1A1A1A' }} />
                    </div>

                    {STEPS.map((step, idx) => {
                        const isEven = idx % 2 === 0;
                        return (
                            <div key={idx} className="craft-step mobile-grid-1" style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(12, 1fr)',
                                gap: '40px',
                                alignItems: 'center'
                            }}>
                                {/* Content */}
                                <div className="mobile-col-span-full mobile-text-left mobile-no-pad" style={{
                                    gridColumn: isEven ? '1 / 6' : '8 / 13',
                                    gridRow: 1,
                                    paddingRight: isEven ? '60px' : '0',
                                    paddingLeft: isEven ? '0' : '60px',
                                    textAlign: isEven ? 'right' : 'left'
                                }}>
                                    <span style={{
                                        fontFamily: 'var(--font-sans)',
                                        fontSize: '11px',
                                        letterSpacing: '0.15em',
                                        color: '#a08060',
                                        display: 'block',
                                        marginBottom: '16px'
                                    }}>
                                        STEP {step.num}
                                    </span>
                                    <h3 style={{
                                        fontFamily: 'var(--font-serif)',
                                        fontSize: '40px',
                                        fontWeight: 400,
                                        marginBottom: '24px'
                                    }}>
                                        {step.title}
                                    </h3>
                                    <p style={{
                                        fontFamily: 'var(--font-sans)',
                                        fontSize: '14px',
                                        lineHeight: 1.6,
                                        color: 'rgba(26,26,26,0.7)'
                                    }}>
                                        {step.text}
                                    </p>
                                </div>

                                {/* Image */}
                                <div className="mobile-col-span-full" style={{
                                    gridColumn: isEven ? '7 / 13' : '1 / 7',
                                    gridRow: 1,
                                    aspectRatio: '16/10',
                                    overflow: 'hidden',
                                    borderRadius: '4px'
                                }}>
                                    <img
                                        src={step.image}
                                        alt={step.title}
                                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                    />
                                </div>
                            </div>
                        );
                    })}

                </div>
            </div>
        </section>
    );
}
