import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { FeaturedMenu } from "@/components/featured-menu"
import { About } from "@/components/about"
import { Testimonials } from "@/components/testimonials"
import { Gallery } from "@/components/gallery"
import { Visit } from "@/components/visit"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <FeaturedMenu />
      <About />
      <Gallery />
      <Testimonials />
      <Visit />
      <Footer />
    </main>
  )
}
