'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

export default function Header() {
    const headerRef = useRef<HTMLElement>(null);

    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);

        // Animate header in on load
        gsap.fromTo(
            headerRef.current,
            { y: -30, opacity: 0 },
            { y: 0, opacity: 1, duration: 1.2, ease: 'power3.out', delay: 0.5 }
        );
    }, []);

    return (
        <header
            ref={headerRef}
            className="mobile-header"
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                zIndex: 900,
                padding: '28px 40px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                pointerEvents: 'none', // Allow clicks to pass through empty space
                mixBlendMode: 'difference', // Everything inside will invert based on background
            }}
        >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', maxWidth: '1000px', position: 'relative' }}>
                {/* Left: Nav Links */}
                <nav className="mobile-header-nav" style={{ display: 'flex', gap: '40px', pointerEvents: 'auto' }}>
                    <Link
                        href="/"
                        data-cursor
                        style={{
                            fontFamily: 'var(--font-sans)',
                            fontSize: '12px',
                            letterSpacing: '0.15em',
                            textTransform: 'uppercase',
                            color: '#FFFFFF',
                            textDecoration: 'none',
                            opacity: 0.7,
                            transition: 'opacity 0.3s',
                        }}
                        onMouseEnter={(e) => (e.currentTarget.style.opacity = '1')}
                        onMouseLeave={(e) => (e.currentTarget.style.opacity = '0.7')}
                    >
                        Home
                    </Link>
                    <Link
                        href="/work"
                        data-cursor
                        style={{
                            fontFamily: 'var(--font-sans)',
                            fontSize: '12px',
                            letterSpacing: '0.15em',
                            textTransform: 'uppercase',
                            color: '#FFFFFF',
                            textDecoration: 'none',
                            opacity: 0.7,
                            transition: 'opacity 0.3s',
                        }}
                        onMouseEnter={(e) => (e.currentTarget.style.opacity = '1')}
                        onMouseLeave={(e) => (e.currentTarget.style.opacity = '0.7')}
                    >
                        Work
                    </Link>
                </nav>

                {/* Center: Logo */}
                <Link
                    href="/"
                    data-cursor
                    className="mobile-header-logo"
                    style={{
                        position: 'absolute',
                        left: '50%',
                        transform: 'translateX(-50%)',
                        textDecoration: 'none',
                        pointerEvents: 'auto',
                    }}
                >
                    <div style={{ textAlign: 'center' }}>
                        <div
                            style={{
                                fontFamily: 'var(--font-serif)',
                                fontSize: '22px',
                                fontWeight: 500,
                                color: '#FFFFFF',
                                letterSpacing: '0.04em',
                                lineHeight: 1.2,
                            }}
                        >
                            Magical Interiors
                        </div>
                        <div
                            style={{
                                fontFamily: 'var(--font-sans)',
                                fontSize: '10px',
                                letterSpacing: '0.22em',
                                textTransform: 'uppercase',
                                color: 'rgba(255,255,255,0.7)',
                                marginTop: '4px',
                            }}
                        >
                            by Mansi Pawar
                        </div>
                    </div>
                </Link>

                {/* Right: Contact Button */}
                <Link
                    href="/contact"
                    data-cursor
                    style={{
                        fontFamily: 'var(--font-sans)',
                        fontSize: '12px',
                        letterSpacing: '0.15em',
                        textTransform: 'uppercase',
                        color: '#FFFFFF',
                        textDecoration: 'none',
                        border: '1px solid rgba(255,255,255,0.3)',
                        borderRadius: '100px',
                        padding: '12px 28px',
                        transition: 'background 0.3s ease, color 0.3s ease, border-color 0.3s ease',
                        pointerEvents: 'auto',
                    }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.background = '#FFFFFF';
                        e.currentTarget.style.color = '#000000';
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'transparent';
                        e.currentTarget.style.color = '#FFFFFF';
                    }}
                >
                    Contact
                </Link>
            </div>
        </header>
    );
}
