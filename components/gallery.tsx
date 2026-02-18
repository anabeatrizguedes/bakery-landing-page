import Image from "next/image"

const images = [
  { src: "/images/sourdough.jpg", alt: "Freshly baked sourdough bread" },
  { src: "/images/croissants.jpg", alt: "Golden flaky croissants" },
  { src: "/images/pastries.jpg", alt: "Assorted French pastries" },
  { src: "/images/cakes.jpg", alt: "Artisan celebration cake" },
]

export function Gallery() {
  return (
    <section className="py-24 lg:py-32 bg-secondary">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent">
            From Our Oven
          </p>
          <h2 className="mt-4 font-serif text-4xl text-foreground md:text-5xl text-balance">
            A glimpse inside the bakery
          </h2>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {images.map((image, index) => (
            <div
              key={image.src}
              className={`relative overflow-hidden rounded-lg ${
                index === 0 ? "aspect-square md:col-span-2 md:row-span-2" : "aspect-square"
              }`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover transition-transform duration-500 hover:scale-105"
                sizes={index === 0 ? "(max-width: 768px) 50vw, 50vw" : "(max-width: 768px) 50vw, 25vw"}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
