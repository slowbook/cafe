import React from 'react'
import FadeIn from './FadeIn'

/**
 * MenuPreview — MENU-01
 * 3-col responsive card grid (tablet 2-col, mobile 1-col).
 * Card: 4:3 image, name, description, price.
 * Hover: image scale 1.05, card soft elevation.
 */
const MENU_ITEMS = [
    {
        image: '/menu-espresso.jpg',
        alt: 'Single Origin Espresso',
        name: 'Single Origin Espresso',
        description: 'Rich, bright, and full of terroir. A single shot of our rotating seasonal micro-lot.',
        price: '$4.80',
        category: 'Coffee',
    },
    {
        image: '/menu-cappuccino.jpg',
        alt: 'Cappuccino',
        name: 'Cappuccino',
        description: 'Velvety steamed milk folded into espresso. Equal parts bold and gentle.',
        price: '$5.20',
        category: 'Coffee',
    },
    {
        image: '/menu-matcha.jpg',
        alt: 'Matcha Latte',
        name: 'Matcha Latte',
        description: 'Ceremonial-grade matcha, steamed with oat milk. Earthy, smooth, calming.',
        price: '$5.80',
        category: 'Specialty',
    },
    {
        image: '/menu-croissant.jpg',
        alt: 'Almond Croissant',
        name: 'House-Made Almond Croissant',
        description: 'Laminated in-house, filled with frangipane, finished with toasted almonds.',
        price: '$6.50',
        category: 'Bakery',
    },
    {
        image: '/coffee-beans.jpg',
        alt: 'Cold Brew',
        name: 'Cold Brew',
        description: '18-hour steep. Smooth, low-acid, served over clear ice with a side of cream.',
        price: '$5.50',
        category: 'Coffee',
    },
    {
        image: '/coffee-cup.jpg',
        alt: 'Flat White',
        name: 'Flat White',
        description: 'A double ristretto pulled short, topped with a thin veil of microfoam.',
        price: '$5.20',
        category: 'Coffee',
    },
]

export default function MenuPreview() {
    return (
        <section id="menu" className="section menu-preview">
            <div className="container">
                <FadeIn>
                    <div className="section-header">
                        <span className="section-label">What We Serve</span>
                        <h2 className="section-title">Our Menu</h2>
                    </div>
                </FadeIn>

                <div className="menu-grid">
                    {MENU_ITEMS.map((item, i) => (
                        <FadeIn key={i} delay={i * 0.07}>
                            <article className="menu-card">
                                <div className="menu-card-image-wrap">
                                    <img
                                        src={item.image}
                                        alt={item.alt}
                                        loading="lazy"
                                        width="400"
                                        height="300"
                                    />
                                    <span className="menu-card-category">{item.category}</span>
                                </div>
                                <div className="menu-card-body">
                                    <div className="menu-card-top">
                                        <h3 className="menu-card-name">{item.name}</h3>
                                        <span className="menu-card-price">{item.price}</span>
                                    </div>
                                    <p className="menu-card-desc">{item.description}</p>
                                </div>
                            </article>
                        </FadeIn>
                    ))}
                </div>
            </div>
        </section>
    )
}
