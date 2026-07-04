'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

const PROJECTS = [
    {
        title: 'The Pawar Residence',
        category: 'Residential',
        location: 'Pune',
        year: '2024',
        image: '/images/project_res_1783138030745.png',
        fallback: '#c4a47c',
        aspect: 'portrait' as const,
    },
    {
        title: 'Serene Office Suite',
        category: 'Commercial',
        location: 'Mumbai',
        year: '2024',
        image: '/images/project_com_1783138040463.png',
        fallback: '#a08060',
        aspect: 'landscape' as const,
    },
    {
        title: 'The Minimalist Home',
        category: 'Residential',
        location: 'Pune',
        year: '2023',
        image: '/images/project_min_1783138102546.png',
        fallback: '#8c7a63',
        aspect: 'portrait' as const,
    },
    {
        title: 'Luxe Penthouse',
        category: 'Residential',
        location: 'Bangalore',
        year: '2023',
        image: '/images/project_pent_1783138112832.png',
        fallback: '#b8956b',
        aspect: 'landscape' as const,
    },
    {
        title: 'The Boutique Cafe',
        category: 'Hospitality',
        location: 'Pune',
        year: '2022',
        image: '/images/project_cafe_1783138122322.png',
        fallback: '#9a8268',
        aspect: 'portrait' as const,
    },
];

export default function HorizontalGallery() {
    const sectionRef = useRef<HTMLElement>(null);
    const trackRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);

        const ctx = gsap.context(() => {
            const track = trackRef.current;
            const section = sectionRef.current;
            if (!track || !section) return;

            const totalWidth = track.scrollWidth;
            const viewWidth = window.innerWidth;
            const distance = totalWidth - viewWidth;

            const st = gsap.to(track, {
                x: -distance,
                ease: 'none',
                scrollTrigger: {
                    id: 'gallery',
                    trigger: section,
                    start: 'top top',
                    end: `+=${distance}`,
                    pin: true,
                    scrub: 1,
                    anticipatePin: 1,
                },
            });

            const cards = track.querySelectorAll('.gallery-card');
            cards.forEach((card) => {
                const img = card.querySelector('img');
                if (!img || !st.scrollTrigger) return;
                gsap.fromTo(
                    img,
                    { xPercent: -10 },
                    {
                        xPercent: 10,
                        ease: 'none',
                        scrollTrigger: {
                            trigger: card,
                            containerAnimation: st,
                            start: 'left right',
                            end: 'right left',
                            scrub: true,
                        },
                    }
                );
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} id="process" style={{ overflow: 'hidden', background: 'var(--bg-primary)', position: 'relative' }}>
            <div style={{ position: 'absolute', top: '48px', left: '80px', zIndex: 10, display: 'flex', alignItems: 'center', gap: '24px' }}>
                <span style={{ fontFamily: 'var(--font-sans)', fontSize: '11px', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--text-secondary)' }}>
                    ✦ Selected Projects
                </span>
                <span style={{ fontFamily: 'var(--font-sans)', fontSize: '11px', letterSpacing: '0.12em', color: 'rgba(26,26,26,0.3)' }}>
                    Scroll to explore →
                </span>
            </div>

            <div ref={trackRef} style={{ display: 'flex', alignItems: 'center', gap: '32px', paddingLeft: '80px', paddingRight: '160px', height: '100vh', willChange: 'transform' }}>
                {PROJECTS.map((project, i) => (
                    <div
                        key={i}
                        className="gallery-card"
                        data-cursor
                        style={{
                            flexShrink: 0,
                            position: 'relative',
                            overflow: 'hidden',
                            borderRadius: '6px',
                            width: project.aspect === 'portrait' ? '360px' : '550px',
                            height: project.aspect === 'portrait' ? '480px' : '340px',
                            background: project.fallback,
                            marginTop: i % 2 === 0 ? '-60px' : '60px',
                        }}
                    >
                        <img
                            src={project.image}
                            alt={project.title}
                            style={{
                                width: '120%',
                                height: '100%',
                                objectFit: 'cover',
                                display: 'block',
                                position: 'absolute',
                                left: '-10%',
                                transform: 'translateZ(0)',
                                willChange: 'transform',
                            }}
                        />
                        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.5) 0%, transparent 50%)' }} />
                        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '24px' }}>
                            <div style={{ fontFamily: 'var(--font-sans)', fontSize: '9px', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'rgba(247,245,240,0.6)', marginBottom: '6px' }}>
                                {project.category} — {project.location}, {project.year}
                            </div>
                            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '20px', fontWeight: 400, color: '#F7F5F0', letterSpacing: '0.01em' }}>
                                {project.title}
                            </h3>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
