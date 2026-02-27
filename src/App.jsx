import Navbar from './components/Navbar'
import Hero from './components/Hero'
import CoffeeStory from './components/CoffeeStory'
import MenuPreview from './components/MenuPreview'
import FeaturedItems from './components/FeaturedItems'
import Testimonials from './components/Testimonials'

export default function App() {
    return (
        <div style={{ background: 'var(--color-bg)' }}>
            <Navbar />
            <main>
                <Hero />
                <CoffeeStory />
                <MenuPreview />
                <FeaturedItems />
                <Testimonials />
            </main>
        </div>
    )
}
