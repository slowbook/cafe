import React from 'react'
import { motion } from 'framer-motion'

/**
 * FadeIn — reusable scroll-reveal wrapper.
 * ALL values locked to design spec:
 *   translateY: 24px, opacity 0→1, 0.6s, cubic-bezier(.16,1,.3,1)
 */
export default function FadeIn({ children, delay = 0, className = '' }) {
    return (
        <motion.div
            className={className}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{
                duration: 0.6,
                delay,
                ease: [0.16, 1, 0.3, 1],
            }}
        >
            {children}
        </motion.div>
    )
}
