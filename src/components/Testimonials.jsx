import React, { useState } from 'react'
import FadeIn from './FadeIn'

/**
 * Testimonials — TEST-01
 * Manual prev/next pagination. NO auto-scroll ever.
 * Gold stars, name, quote. Soft border cards.
 */
const TESTIMONIALS = [
    {
        name: 'Priya M.',
        role: 'Regular, Tuesday mornings',
        quote: 'There is no other place in the city where I feel this calm before 9am. The espresso is extraordinary — the kind that makes you slow down.',
        stars: 5,
    },
    {
        name: 'James T.',
        role: 'Visited from London',
        quote: 'I was not expecting much from a café on a side street. But the flat white was the best I have had outside of Melbourne. The space, the light, the quiet — all of it.',
        stars: 5,
    },
    {
        name: 'Leila K.',
        role: 'Local food writer',
        quote: 'Café Aurora understands restraint. The menu is short, the atmosphere is deliberate, and the almond croissant is genuinely the best in the neighbourhood.',
        stars: 5,
    },
    {
        name: 'Rohan S.',
        role: 'Works nearby',
        quote: 'I come here when I need to think. The matcha is perfect and the staff never rush you. That matters more than people realise.',
        stars: 5,
    },
]

function StarIcon() {
    return (
        <svg width="16" height="16" viewBox="0 0 16 16" fill="var(--color-accent)" aria-hidden="true">
            <path d="M8 1l1.76 4.26L14 5.68l-3 2.92.71 4.12L8 10.5l-3.71 2.22.71-4.12-3-2.92 4.24-.42z" />
        </svg>
    )
}

export default function Testimonials() {
    const [current, setCurrent] = useState(0)
    const total = TESTIMONIALS.length

    const prev = () => setCurrent((c) => (c - 1 + total) % total)
    const next = () => setCurrent((c) => (c + 1) % total)

    const t = TESTIMONIALS[current]

    return (
        <section id="testimonials" className="section testimonials">
            <div className="container">
                <FadeIn>
                    <div className="section-header">
                        <span className="section-label">Guest Words</span>
                        <h2 className="section-title">Moments Worth Remembering</h2>
                    </div>
                </FadeIn>

                <FadeIn delay={0.15}>
                    <div className="testimonials-stage">
                        <div className="testimonial-card" key={current}>
                            {/* Stars */}
                            <div className="testimonial-stars" aria-label={`${t.stars} stars`}>
                                {Array.from({ length: t.stars }).map((_, i) => (
                                    <StarIcon key={i} />
                                ))}
                            </div>

                            {/* Quote */}
                            <blockquote className="testimonial-quote">
                                &ldquo;{t.quote}&rdquo;
                            </blockquote>

                            {/* Attribution */}
                            <div className="testimonial-author">
                                <span className="testimonial-name">{t.name}</span>
                                <span className="testimonial-role">{t.role}</span>
                            </div>
                        </div>

                        {/* Manual pagination */}
                        <div className="testimonial-controls">
                            <button
                                className="testimonial-btn"
                                onClick={prev}
                                aria-label="Previous testimonial"
                            >
                                ←
                            </button>

                            <div className="testimonial-dots" role="tablist" aria-label="Testimonial navigation">
                                {TESTIMONIALS.map((_, i) => (
                                    <button
                                        key={i}
                                        role="tab"
                                        aria-selected={i === current}
                                        className={`testimonial-dot${i === current ? ' active' : ''}`}
                                        onClick={() => setCurrent(i)}
                                        aria-label={`Go to testimonial ${i + 1}`}
                                    />
                                ))}
                            </div>

                            <button
                                className="testimonial-btn"
                                onClick={next}
                                aria-label="Next testimonial"
                            >
                                →
                            </button>
                        </div>
                    </div>
                </FadeIn>
            </div>
        </section>
    )
}
