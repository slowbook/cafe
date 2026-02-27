import React from 'react'
import FadeIn from './FadeIn'

/**
 * FeaturedItems — FEAT-01
 * Full-bleed editorial rows with large background image,
 * centered serif title, gentle dark overlay.
 * No auto-scroll. No competing animations.
 */
const FEATURED = [
    {
        image: '/featured-espresso.jpg',
        label: 'Signature Series',
        title: 'Espresso Classics',
        description: 'The foundation of everything we do. Pulled slow, served with intention.',
        cta: 'View Classics',
    },
    {
        image: '/featured-seasonal.jpg',
        label: 'Limited Offerings',
        title: 'Seasonal Specials',
        description: 'Crafted with what the season offers. Here today, remembered always.',
        cta: 'See What\'s New',
    },
]

export default function FeaturedItems() {
    return (
        <section id="featured" className="featured-items">
            {FEATURED.map((item, i) => (
                <FadeIn key={i} delay={0.1}>
                    <div className="featured-row">
                        <img
                            src={item.image}
                            alt={item.title}
                            className="featured-bg"
                            loading="lazy"
                            width="1440"
                            height="700"
                        />
                        <div className="featured-overlay" aria-hidden="true" />
                        <div className="featured-content">
                            <span className="featured-label">{item.label}</span>
                            <h2 className="featured-title">{item.title}</h2>
                            <p className="featured-desc">{item.description}</p>
                            <button className="btn featured-cta">{item.cta}</button>
                        </div>
                    </div>
                </FadeIn>
            ))}
        </section>
    )
}
