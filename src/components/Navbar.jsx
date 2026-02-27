import React, { useEffect, useState } from 'react'

const LINKS = ['Menu', 'Coffee', 'Bakery', 'Visit', 'Gallery', 'Contact']

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false)

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 40)
        window.addEventListener('scroll', onScroll, { passive: true })
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    return (
        <nav className={`navbar${scrolled ? ' scrolled' : ''}`}>
            <div className="container">
                {/* Logo */}
                <a href="#home" className="nav-logo" aria-label="Café Aurora home">
                    Café Aurora
                </a>

                {/* Center links */}
                <ul className="nav-links" role="list">
                    {LINKS.map((label) => (
                        <li key={label}>
                            <a
                                href={`#${label.toLowerCase()}`}
                                className="nav-link"
                            >
                                {label}
                            </a>
                        </li>
                    ))}
                </ul>

                {/* CTA */}
                <button className="nav-cta" aria-label="Reserve a table">
                    Reserve a Table
                </button>
            </div>
        </nav>
    )
}
