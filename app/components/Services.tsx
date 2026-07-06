'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

const SERVICES = [
    {
        title: 'Architecture',
        desc: 'Structural beauty and spatial poetry in every blueprint.',
        image: '/images/service_arch_1783137999558.png',
        fallback: '#8c7a63',
    },
    {
        title: 'Design',
        desc: 'Interior environments crafted for how you truly live.',
        image: '/images/service_design_1783138008801.png',
        fallback: '#a08060',
    },
    {
        title: 'Decor',
        desc: 'The final layer of artistry — objects, textiles, light.',
        image: '/images/service_decor_1783138019970.png',
        fallback: '#b8956b',
    },
];

function useFollowPointer(containerRef: React.RefObject<HTMLElement | null>) {
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const springConfig = { stiffness: 50, damping: 20, mass: 1 };
    const springX = useSpring(x, springConfig);
    const springY = useSpring(y, springConfig);

    useEffect(() => {
        const el = containerRef.current;
        if (!el) return;

        const handleMouseMove = (e: MouseEvent) => {
            const rect = el.getBoundingClientRect();
            x.set(e.clientX - rect.left);
            y.set(e.clientY - rect.top);
        };

        el.addEventListener('mousemove', handleMouseMove);
        return () => el.removeEventListener('mousemove', handleMouseMove);
    }, [containerRef, x, y]);

    return { springX, springY };
}

export default function Services() {
    const sectionRef = useRef<HTMLElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const [activeIndex, setActiveIndex] = useState<number | null>(null);
    const { springX, springY } = useFollowPointer(containerRef as React.RefObject<HTMLElement>);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);

        const ctx = gsap.context(() => {
            const label = sectionRef.current?.querySelector('.services-label');
            const items = sectionRef.current
                ? Array.from(sectionRef.current.querySelectorAll('.service-item'))
                : [];

            if (label) {
                gsap.fromTo(
                    label,
                    { opacity: 0, x: -30 },
                    {
                        opacity: 1,
                        x: 0,
                        duration: 1,
                        ease: 'power3.out',
                        scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' },
                    }
                );
            }

            if (items.length > 0) {
                gsap.fromTo(
                    items,
                    { opacity: 0, y: 60 },
                    {
                        opacity: 1,
                        y: 0,
                        stagger: 0.12,
                        duration: 1.2,
                        ease: 'power3.out',
                        scrollTrigger: { trigger: sectionRef.current, start: 'top 65%' },
                    }
                );
            }
        }, sectionRef);
        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} id="work" className="mobile-pad mobile-pad-y-lg" style={{ padding: '120px 80px', background: 'var(--bg-secondary)', position: 'relative', overflow: 'hidden' }}>
            <div className="services-label" style={{ fontFamily: 'var(--font-sans)', fontSize: '11px', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--text-secondary)', marginBottom: '80px', opacity: 0 }}>
                ✦ What We Do
            </div>
            <div ref={containerRef} style={{ position: 'relative' }}>
                {SERVICES.map((service, i) => (
                    <div
                        key={service.title}
                        className="service-item mobile-grid-1"
                        onMouseEnter={() => setActiveIndex(i)}
                        onMouseLeave={() => setActiveIndex(null)}
                        data-cursor
                        style={{ borderTop: '1px solid rgba(26,26,26,0.1)', padding: '40px 0', display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'none', opacity: 0 }}
                    >
                        <div style={{ display: 'flex', alignItems: 'baseline', gap: '32px' }}>
                            <span style={{ fontFamily: 'var(--font-sans)', fontSize: '11px', letterSpacing: '0.15em', color: 'var(--text-secondary)', minWidth: '32px' }}>0{i + 1}</span>
                            <h3 className="mobile-text-large" style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(48px, 8vw, 112px)', fontWeight: 400, lineHeight: 1, color: activeIndex === null ? 'var(--text-primary)' : activeIndex === i ? 'var(--text-primary)' : 'rgba(26,26,26,0.2)', transition: 'color 0.4s ease', letterSpacing: '-0.02em' }}>
                                {service.title}
                            </h3>
                        </div>
                        <p className="mobile-width-full mobile-text-left" style={{ fontFamily: 'var(--font-sans)', fontSize: '14px', color: 'var(--text-secondary)', maxWidth: '280px', lineHeight: 1.6, opacity: activeIndex === i ? 1 : 0, transform: activeIndex === i ? 'translateY(0)' : 'translateY(10px)', transition: 'opacity 0.4s ease, transform 0.4s ease' }}>
                            {service.desc}
                        </p>
                    </div>
                ))}
                <div style={{ borderTop: '1px solid rgba(26,26,26,0.1)' }} />
                {activeIndex !== null && (
                    <motion.div
                        className="mobile-hide"
                        style={{
                            x: springX,
                            y: springY,
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            width: '400px',
                            height: '500px',
                            pointerEvents: 'none',
                            zIndex: 10,
                            translateX: '-50%',
                            translateY: '-50%',
                            borderRadius: '4px',
                            overflow: 'hidden',
                            boxShadow: '0 24px 80px rgba(0,0,0,0.2)',
                            willChange: 'transform',
                        }}
                    >
                        <div style={{ width: '100%', height: '100%', background: SERVICES[activeIndex].fallback, position: 'relative' }}>
                            <img
                                key={activeIndex}
                                src={SERVICES[activeIndex].image}
                                alt="Service showcase"
                                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                            />
                        </div>
                    </motion.div>
                )}
            </div>
        </section>
    );
}
