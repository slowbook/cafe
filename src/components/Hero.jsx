import React from 'react'
import { motion } from 'framer-motion'

/**
 * Hero — HERO-01
 * Full-viewport editorial image with title, subtitle, CTAs.
 * Fade-in text with subtle translateY on load.
 */
export default function Hero() {
    const textVariants = {
        hidden: { opacity: 0, y: 24 },
        visible: (delay) => ({
            opacity: 1,
            y: 0,
            transition: {
                delay,
                duration: 0.6,
                ease: [0.16, 1, 0.3, 1],
            },
        }),
    }

    return (
        <section id="home" className="hero">
            {/* Editorial background image */}
            <img
                src="/hero.jpg"
                alt="Café Aurora interior — early morning light"
                className="hero-media"
                loading="eager"
                width="1920"
                height="1080"
            />

            {/* Soft cream gradient overlay */}
            <div className="hero-overlay" aria-hidden="true" />

            {/* Text content */}
            <div className="hero-content">
                <motion.h1
                    className="hero-title"
                    initial="hidden"
                    animate="visible"
                    custom={0.2}
                    variants={textVariants}
                >
                    Where Craft
                    <br />Meets Calm.
                </motion.h1>

                <motion.p
                    className="hero-subtitle"
                    initial="hidden"
                    animate="visible"
                    custom={0.4}
                    variants={textVariants}
                >
                    Slow mornings. Perfect cups. Warm moments.
                </motion.p>

                <motion.div
                    className="hero-actions"
                    initial="hidden"
                    animate="visible"
                    custom={0.55}
                    variants={textVariants}
                >
                    <a href="#menu" className="btn btn-primary">Explore Menu</a>
                    <a href="#contact" className="btn btn-outline">Reserve a Table</a>
                </motion.div>
            </div>

            {/* Scroll indicator */}
            <div className="scroll-indicator" aria-hidden="true">
                <div className="scroll-indicator-line" />
                <span>Scroll</span>
            </div>
        </section>
    )
}
