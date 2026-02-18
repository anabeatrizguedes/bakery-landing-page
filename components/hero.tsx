import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-8">
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-6">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent">
              Handcrafted Since 1987
            </p>
            <h1 className="font-serif text-5xl leading-tight text-foreground md:text-6xl lg:text-7xl text-balance">
              Baked with love, served with warmth
            </h1>
            <p className="max-w-md text-lg leading-relaxed text-muted-foreground">
              Every morning, our bakers craft breads and pastries using time-honored recipes and the finest local ingredients. Taste the difference tradition makes.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Button size="lg" asChild>
              <Link href="#menu">
                Explore Our Menu
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link href="#about">Our Story</Link>
            </Button>
          </div>
          <div className="flex items-center gap-8 pt-4">
            <div>
              <p className="font-serif text-3xl text-foreground">37+</p>
              <p className="text-sm text-muted-foreground">Years of craft</p>
            </div>
            <div className="h-10 w-px bg-border" />
            <div>
              <p className="font-serif text-3xl text-foreground">50+</p>
              <p className="text-sm text-muted-foreground">Daily varieties</p>
            </div>
            <div className="h-10 w-px bg-border" />
            <div>
              <p className="font-serif text-3xl text-foreground">100%</p>
              <p className="text-sm text-muted-foreground">Natural ingredients</p>
            </div>
          </div>
        </div>
        <div className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-lg">
            <Image
              src="/images/hero-bakery.jpg"
              alt="Inside our artisan bakery with fresh baked goods on display"
              fill
              className="object-cover"
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          <div className="absolute -bottom-6 -left-6 rounded-lg bg-card p-6 shadow-lg border border-border hidden lg:block">
            <p className="text-sm text-muted-foreground">Open daily</p>
            <p className="font-serif text-xl text-foreground">7:00 AM - 7:00 PM</p>
          </div>
        </div>
      </div>
    </section>
  )
}
