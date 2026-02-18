import Image from "next/image"
import { ArrowRight } from "lucide-react"

const categories = [
  {
    title: "Artisan Breads",
    description: "Sourdough, rye, whole wheat, and more — slow-fermented for deep flavor and a perfect crust.",
    image: "/images/sourdough.jpg",
    count: "12 varieties",
  },
  {
    title: "Viennoiserie",
    description: "Buttery croissants, pain au chocolat, and danish pastries layered to flaky perfection.",
    image: "/images/croissants.jpg",
    count: "8 varieties",
  },
  {
    title: "Celebration Cakes",
    description: "Custom cakes for every occasion, crafted with seasonal fruits and house-made creams.",
    image: "/images/cakes.jpg",
    count: "15 varieties",
  },
]

export function FeaturedMenu() {
  return (
    <section id="menu" className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent">
            Our Menu
          </p>
          <h2 className="mt-4 font-serif text-4xl text-foreground md:text-5xl text-balance">
            Freshly baked, every single day
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            From crusty sourdough loaves to delicate pastries, every item leaves our oven with care.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {categories.map((category) => (
            <div
              key={category.title}
              className="group relative overflow-hidden rounded-lg border border-border bg-card transition-all hover:shadow-lg"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={category.image}
                  alt={category.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-medium uppercase tracking-[0.15em] text-accent">
                    {category.count}
                  </p>
                  <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-1" />
                </div>
                <h3 className="mt-3 font-serif text-2xl text-card-foreground">
                  {category.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {category.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
