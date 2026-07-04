'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function ContactPage() {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                '.reveal-text',
                { y: 50, opacity: 0 },
                { y: 0, opacity: 1, stagger: 0.1, duration: 1.2, ease: 'power3.out', delay: 0.2 }
            );
            gsap.fromTo(
                '.reveal-fade',
                { opacity: 0 },
                { opacity: 1, duration: 1.5, ease: 'power2.out', delay: 0.8 }
            );
        }, containerRef);
        return () => ctx.revert();
    }, []);

    return (
        <main style={{ background: '#1A1A1A', minHeight: '100vh', color: '#F7F5F0' }}>
            <Header />

            <div ref={containerRef} style={{ paddingTop: '180px', paddingBottom: '120px', paddingLeft: '80px', paddingRight: '80px', maxWidth: '1400px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px' }}>

                {/* Left Column: Typography & Contact Info */}
                <div>
                    <h1 className="reveal-text" style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(48px, 8vw, 120px)', fontWeight: 400, lineHeight: 0.9, letterSpacing: '-0.02em', marginBottom: '40px' }}>
                        Let's create<br />something<br /><span style={{ fontStyle: 'italic', color: 'rgba(247,245,240,0.5)' }}>magical.</span>
                    </h1>

                    <div className="reveal-fade" style={{ display: 'flex', flexDirection: 'column', gap: '40px', marginTop: '80px' }}>
                        <div>
                            <div style={{ fontFamily: 'var(--font-sans)', fontSize: '10px', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'rgba(247,245,240,0.4)', marginBottom: '16px' }}>Enquiries</div>
                            <a href="mailto:hello@mansipawar.com" data-cursor style={{ fontFamily: 'var(--font-serif)', fontSize: '24px', color: '#F7F5F0', textDecoration: 'none' }}>
                                hello@mansipawar.com
                            </a>
                        </div>

                        <div>
                            <div style={{ fontFamily: 'var(--font-sans)', fontSize: '10px', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'rgba(247,245,240,0.4)', marginBottom: '16px' }}>Studio</div>
                            <p style={{ fontFamily: 'var(--font-sans)', fontSize: '14px', color: 'rgba(247,245,240,0.7)', lineHeight: 1.6, maxWidth: '280px' }}>
                                Level 4, The Pavilion<br />
                                Senapati Bapat Road<br />
                                Pune, Maharashtra 411016
                            </p>
                        </div>
                    </div>
                </div>

                {/* Right Column: Sleek Form */}
                <div className="reveal-fade" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', justifyContent: 'center' }}>
                    <form style={{ display: 'flex', flexDirection: 'column', gap: '40px', width: '100%', maxWidth: '500px' }} onSubmit={(e) => e.preventDefault()}>

                        <div style={{ position: 'relative' }}>
                            <input
                                type="text"
                                placeholder="Name"
                                data-cursor
                                style={{
                                    width: '100%',
                                    background: 'transparent',
                                    border: 'none',
                                    borderBottom: '1px solid rgba(247,245,240,0.2)',
                                    padding: '16px 0',
                                    color: '#F7F5F0',
                                    fontFamily: 'var(--font-sans)',
                                    fontSize: '16px',
                                    outline: 'none',
                                    transition: 'border-color 0.3s'
                                }}
                                onFocus={(e) => e.currentTarget.style.borderBottom = '1px solid rgba(247,245,240,0.8)'}
                                onBlur={(e) => e.currentTarget.style.borderBottom = '1px solid rgba(247,245,240,0.2)'}
                            />
                        </div>

                        <div style={{ position: 'relative' }}>
                            <input
                                type="email"
                                placeholder="Email Address"
                                data-cursor
                                style={{
                                    width: '100%',
                                    background: 'transparent',
                                    border: 'none',
                                    borderBottom: '1px solid rgba(247,245,240,0.2)',
                                    padding: '16px 0',
                                    color: '#F7F5F0',
                                    fontFamily: 'var(--font-sans)',
                                    fontSize: '16px',
                                    outline: 'none',
                                    transition: 'border-color 0.3s'
                                }}
                                onFocus={(e) => e.currentTarget.style.borderBottom = '1px solid rgba(247,245,240,0.8)'}
                                onBlur={(e) => e.currentTarget.style.borderBottom = '1px solid rgba(247,245,240,0.2)'}
                            />
                        </div>

                        <div style={{ position: 'relative' }}>
                            <textarea
                                placeholder="Tell us about your space..."
                                rows={4}
                                data-cursor
                                style={{
                                    width: '100%',
                                    background: 'transparent',
                                    border: 'none',
                                    borderBottom: '1px solid rgba(247,245,240,0.2)',
                                    padding: '16px 0',
                                    color: '#F7F5F0',
                                    fontFamily: 'var(--font-sans)',
                                    fontSize: '16px',
                                    outline: 'none',
                                    resize: 'none',
                                    transition: 'border-color 0.3s'
                                }}
                                onFocus={(e) => e.currentTarget.style.borderBottom = '1px solid rgba(247,245,240,0.8)'}
                                onBlur={(e) => e.currentTarget.style.borderBottom = '1px solid rgba(247,245,240,0.2)'}
                            />
                        </div>

                        <button
                            type="submit"
                            data-cursor
                            style={{
                                background: '#F7F5F0',
                                color: '#1A1A1A',
                                border: 'none',
                                fontFamily: 'var(--font-sans)',
                                fontSize: '11px',
                                letterSpacing: '0.15em',
                                textTransform: 'uppercase',
                                padding: '24px 48px',
                                marginTop: '16px',
                                borderRadius: '100px',
                                width: 'fit-content',
                                cursor: 'none',
                                transition: 'transform 0.3s cubic-bezier(0.22, 1, 0.36, 1), background 0.3s',
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = 'scale(1.05)';
                                e.currentTarget.style.background = '#FFFFFF';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = 'scale(1)';
                                e.currentTarget.style.background = '#F7F5F0';
                            }}
                        >
                            Submit Inquiry
                        </button>

                    </form>
                </div>
            </div>

            {/* We use the Footer but wait, our Footer has a cinematic parallax. Having it on contact page is awesome! */}
            <Footer />
        </main>
    );
}
