import Image from "next/image"

export function About() {
  return (
    <section id="about" className="py-24 lg:py-32 bg-secondary">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
          <div className="relative">
            <div className="relative aspect-[3/4] overflow-hidden rounded-lg">
              <Image
                src="/images/baker.jpg"
                alt="Our head baker kneading dough"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <div className="absolute -bottom-4 -right-4 h-32 w-32 rounded-lg bg-accent hidden lg:block" />
          </div>

          <div className="flex flex-col gap-6">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent">
              Our Story
            </p>
            <h2 className="font-serif text-4xl text-foreground md:text-5xl text-balance">
              Three generations of passion
            </h2>
            <div className="flex flex-col gap-4 text-muted-foreground leading-relaxed">
              <p>
                What began as a small family kitchen in 1987 has grown into one of the
                most beloved bakeries in the neighborhood. Founded by Marie and Pierre Dubois,
                La Mie Doree was born from a simple belief: great bread takes time, patience,
                and the very best ingredients.
              </p>
              <p>
                Today, the third generation of our family continues this legacy. We still use
                the same sourdough starter Marie cultivated over three decades ago, and every loaf
                is shaped by hand, just as it always has been.
              </p>
              <p>
                We source our flour from local mills, our butter from pasture-raised cows, and our
                fruit from nearby orchards. Because when you start with the best, the result speaks
                for itself.
              </p>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-6">
              <div className="rounded-lg border border-border bg-card p-5">
                <p className="font-serif text-3xl text-foreground">1987</p>
                <p className="mt-1 text-sm text-muted-foreground">Year founded</p>
              </div>
              <div className="rounded-lg border border-border bg-card p-5">
                <p className="font-serif text-3xl text-foreground">3rd Gen</p>
                <p className="mt-1 text-sm text-muted-foreground">Family run</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
