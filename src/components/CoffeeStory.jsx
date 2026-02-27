import React from 'react'
import FadeIn from './FadeIn'

/**
 * CoffeeStory — COFFEE-01
 * Alternating editorial split rows: image + copy.
 * Generous spacing, no decorative elements, text left-aligned.
 */
const STORY_ROWS = [
    {
        label: 'Our Beans',
        heading: 'Single origin.\nCarefully sourced.',
        body: 'We work directly with small-lot farms in Ethiopia, Colombia, and Guatemala. Each bean is selected for its unique terroir — the altitude, the soil, the hands that picked it. Nothing here is accidental.',
        image: '/coffee-beans.jpg',
        imageAlt: 'Single origin coffee beans on a stone surface',
        reversed: false,
    },
    {
        label: 'Our Craft',
        heading: 'Every cup.\nA quiet ritual.',
        body: 'Our baristas train for months before they pull their first shot. We believe coffee is a slow practice — not a habit, but a moment of intention. Dialled in with precision. Served with warmth.',
        image: '/coffee-cup.jpg',
        imageAlt: 'Artisan flat white on marble counter',
        reversed: true,
    },
]

export default function CoffeeStory() {
    return (
        <section id="coffee" className="coffee-story section">
            <div className="container">
                {STORY_ROWS.map((row, i) => (
                    <div
                        key={i}
                        className={`coffee-story-row${row.reversed ? ' reversed' : ''}`}
                    >
                        <FadeIn delay={0.1}>
                            <div className="coffee-story-text">
                                <span className="coffee-story-label">{row.label}</span>
                                <h2 className="coffee-story-heading">
                                    {row.heading.split('\n').map((line, j) => (
                                        <React.Fragment key={j}>
                                            {line}
                                            {j < row.heading.split('\n').length - 1 && <br />}
                                        </React.Fragment>
                                    ))}
                                </h2>
                                <p className="coffee-story-body">{row.body}</p>
                            </div>
                        </FadeIn>

                        <FadeIn delay={0.2}>
                            <div className="coffee-story-image-wrap">
                                <img
                                    src={row.image}
                                    alt={row.imageAlt}
                                    loading="lazy"
                                    width="800"
                                    height="1000"
                                />
                            </div>
                        </FadeIn>
                    </div>
                ))}
            </div>
        </section>
    )
}
