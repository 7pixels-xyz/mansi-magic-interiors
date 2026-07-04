'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

const PROJECTS = [
    {
        id: 'res-1',
        title: 'The Pawar Residence',
        category: 'Residential',
        location: 'Pune',
        year: '2024',
        image: '/images/project_res_1783138030745.png',
        fallback: '#c4a47c',
        aspect: 'portrait' as const,
        description: 'A deeply personal sanctuary blending wabi-sabi principles with contemporary luxury. The material palette speaks in hushed tones of travertine, limewash, and aged oak.',
        images: [
            '/images/manifesto_1_1783138073310.png',
            '/images/manifesto_2_1783138082888.png'
        ]
    },
    {
        id: 'com-1',
        title: 'Serene Office Suite',
        category: 'Commercial',
        location: 'Mumbai',
        year: '2024',
        image: '/images/project_com_1783138040463.png',
        fallback: '#a08060',
        aspect: 'landscape' as const,
        description: 'Rethinking the modern workspace. This commercial suite prioritizes natural light and organic forms to foster creativity and calm.',
        images: [
            '/images/service_arch_1783137999558.png',
            '/images/manifesto_3_1783138092559.png'
        ]
    },
    {
        id: 'res-2',
        title: 'The Minimalist Home',
        category: 'Residential',
        location: 'Pune',
        year: '2023',
        image: '/images/project_min_1783138102546.png',
        fallback: '#8c7a63',
        aspect: 'portrait' as const,
        description: 'A study in restraint. Eliminating the non-essential to reveal the profound beauty of empty space and subtle textures.',
        images: [
            '/images/service_design_1783138008801.png',
            '/images/hero_interior_1783137984570.png'
        ]
    },
    {
        id: 'res-3',
        title: 'Luxe Penthouse',
        category: 'Residential',
        location: 'Bangalore',
        year: '2023',
        image: '/images/project_pent_1783138112832.png',
        fallback: '#b8956b',
        aspect: 'landscape' as const,
        description: 'High-altitude living with panoramic city views. Darker, richer tones anchor the space against the expansive glass envelope.',
        images: [
            '/images/project_res_1783138030745.png'
        ]
    },
    {
        id: 'hos-1',
        title: 'The Boutique Cafe',
        category: 'Hospitality',
        location: 'Pune',
        year: '2022',
        image: '/images/project_cafe_1783138122322.png',
        fallback: '#9a8268',
        aspect: 'portrait' as const,
        description: 'An intimate neighborhood cafe designed to feel like a warm embrace. Combining tactile surfaces with soft, diffused lighting.',
        images: [
            '/images/service_decor_1783138019970.png',
            '/images/project_com_1783138040463.png'
        ]
    },
];

export default function WorkGallery() {
    const [selectedId, setSelectedId] = useState<string | null>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    // Stop body scroll when modal is open
    useEffect(() => {
        if (selectedId) {
            document.body.style.overflow = 'hidden';
            // If lenis is active globally on window, we can try to pause it, but standard overflow: hidden helps.
        } else {
            document.body.style.overflow = '';
        }
    }, [selectedId]);

    const selectedProject = PROJECTS.find(p => p.id === selectedId);

    return (
        <div ref={containerRef} style={{ background: 'var(--bg-primary)', position: 'relative' }}>

            {/* Page Title */}
            <div style={{ paddingTop: '180px', paddingBottom: '80px', paddingLeft: '80px', paddingRight: '80px' }}>
                <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(64px, 10vw, 150px)', fontWeight: 400, color: 'var(--text-primary)', lineHeight: 0.9, letterSpacing: '-0.02em', marginBottom: '40px' }}>
                    Selected<br />Works
                </h1>
                <div style={{ fontFamily: 'var(--font-sans)', fontSize: '14px', letterSpacing: '0.02em', color: 'var(--text-secondary)', maxWidth: '400px', lineHeight: 1.6 }}>
                    A curated selection of our finest residential, commercial, and hospitality projects. Click to explore the spaces we've crafted.
                </div>
            </div>

            {/* Grid Layout (Asymmetric Masonry-style) */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '40px', padding: '0 80px 160px', alignItems: 'start' }}>
                {PROJECTS.map((project, i) => {
                    // Create an asymmetric grid loop
                    const gridColSpan = project.aspect === 'landscape' ? 'span 8' : 'span 4';
                    const gridColStart = i % 2 === 0 ? 'auto' : (project.aspect === 'landscape' ? '5' : '9');
                    const marginTop = i % 2 === 1 ? '120px' : '0px';

                    return (
                        <motion.div
                            layoutId={`card-container-${project.id}`}
                            key={project.id}
                            onClick={() => setSelectedId(project.id)}
                            data-cursor
                            style={{
                                gridColumn: `${gridColStart} / ${gridColSpan}`,
                                marginTop,
                                cursor: 'none',
                                position: 'relative',
                            }}
                        >
                            <div style={{ position: 'relative', overflow: 'hidden', borderRadius: '4px', aspectRatio: project.aspect === 'landscape' ? '16/9' : '3/4', background: project.fallback }}>
                                <motion.img
                                    layoutId={`image-${project.id}`}
                                    src={project.image}
                                    alt={project.title}
                                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                                />
                            </div>
                            <motion.div layoutId={`info-${project.id}`} style={{ marginTop: '20px' }}>
                                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '24px', fontWeight: 400, color: 'var(--text-primary)', marginBottom: '8px' }}>{project.title}</h3>
                                <div style={{ fontFamily: 'var(--font-sans)', fontSize: '11px', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--text-secondary)' }}>
                                    {project.category} — {project.year}
                                </div>
                            </motion.div>
                        </motion.div>
                    );
                })}
            </div>

            {/* Emblem Modal via AnimatePresence */}
            <AnimatePresence>
                {selectedId && selectedProject && (
                    <div style={{ position: 'fixed', inset: 0, zIndex: 999 }}>

                        {/* Modal Backdrop Fade */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                            style={{ position: 'absolute', inset: 0, background: 'rgba(26,26,26,0.9)' }}
                            onClick={() => setSelectedId(null)}
                        />

                        {/* Seamless Layout Container (Scrollable) */}
                        <motion.div
                            layoutId={`card-container-${selectedProject.id}`}
                            data-lenis-prevent="true"
                            style={{
                                position: 'absolute',
                                inset: '2vh 2vw', // Slight margin around it to show the backdrop
                                width: '96vw',
                                height: '96vh',
                                borderRadius: '12px',
                                overflowY: 'auto',
                                overflowX: 'hidden',
                                background: '#1A1A1A',
                                pointerEvents: 'auto',
                                boxShadow: '0 40px 100px rgba(0,0,0,0.8)'
                            }}
                            transition={{ type: "spring", damping: 30, stiffness: 200, mass: 1 }}
                        >
                            {/* Image morphs to hero banner but scrolls up organically */}
                            <div style={{ position: 'relative', width: '100%', height: '70vh', overflow: 'hidden' }}>
                                <motion.img
                                    layoutId={`image-${selectedProject.id}`}
                                    src={selectedProject.image}
                                    alt={selectedProject.title}
                                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                                />

                                {/* Close Button */}
                                <motion.button
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.8 }}
                                    transition={{ delay: 0.3, duration: 0.4 }}
                                    onClick={(e) => { e.stopPropagation(); setSelectedId(null); }}
                                    data-cursor
                                    style={{
                                        position: 'fixed', // Fixed to the viewport so it doesn't scroll away
                                        top: '6vh',
                                        right: '6vw',
                                        width: '60px',
                                        height: '60px',
                                        borderRadius: '50%',
                                        background: 'rgba(26,26,26,0.3)',
                                        backdropFilter: 'blur(10px)',
                                        border: '1px solid rgba(247,245,240,0.2)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        color: '#F7F5F0',
                                        fontFamily: 'var(--font-sans)',
                                        fontSize: '10px',
                                        letterSpacing: '0.1em',
                                        textTransform: 'uppercase',
                                        cursor: 'none',
                                        zIndex: 1000,
                                    }}
                                >
                                    Close
                                </motion.button>
                            </div>

                            {/* Detail Content */}
                            <div style={{ padding: '80px', background: '#1A1A1A' }}>
                                <motion.div layoutId={`info-${selectedProject.id}`}>
                                    <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(48px, 6vw, 100px)', fontWeight: 400, color: '#F7F5F0', marginBottom: '24px', letterSpacing: '-0.02em', lineHeight: 1 }}>{selectedProject.title}</h3>
                                    <div style={{ display: 'flex', gap: '32px', fontFamily: 'var(--font-sans)', fontSize: '11px', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(247,245,240,0.6)' }}>
                                        <span>{selectedProject.category}</span>
                                        <span>{selectedProject.location}</span>
                                        <span>{selectedProject.year}</span>
                                    </div>
                                </motion.div>

                                <motion.div
                                    initial={{ opacity: 0, y: 40 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: 20 }}
                                    transition={{ delay: 0.2, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                                    style={{ marginTop: '80px', display: 'grid', gridTemplateColumns: 'minmax(300px, 1fr) 2fr', gap: '80px' }}
                                >
                                    <p style={{ fontFamily: 'var(--font-serif)', fontSize: '24px', color: '#F7F5F0', lineHeight: 1.5, fontStyle: 'italic', opacity: 0.9 }}>
                                        "{selectedProject.description}"
                                    </p>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
                                        {selectedProject.images.map((img, idx) => (
                                            <div key={idx} style={{ position: 'relative', width: '100%', aspectRatio: '16/9', overflow: 'hidden', borderRadius: '4px' }}>
                                                <img src={img} alt="Detail" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                            </div>
                                        ))}
                                    </div>
                                </motion.div>

                            </div>
                        </motion.div>

                    </div>
                )}
            </AnimatePresence>

        </div>
    );
}
