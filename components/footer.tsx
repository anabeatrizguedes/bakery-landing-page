import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t border-border bg-secondary">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="flex flex-col items-center gap-8 md:flex-row md:justify-between">
          <div className="text-center md:text-left">
            <Link href="/" className="font-serif text-2xl text-foreground">
              La Mie Doree
            </Link>
            <p className="mt-2 max-w-xs text-sm text-muted-foreground">
              Artisan bakery crafting breads, pastries, and cakes with love since 1987.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-6 text-sm text-muted-foreground">
            <Link href="#about" className="transition-colors hover:text-foreground">
              Our Story
            </Link>
            <Link href="#menu" className="transition-colors hover:text-foreground">
              Menu
            </Link>
            <Link href="#testimonials" className="transition-colors hover:text-foreground">
              Testimonials
            </Link>
            <Link href="#visit" className="transition-colors hover:text-foreground">
              Visit Us
            </Link>
          </div>
        </div>

        <div className="mt-10 border-t border-border pt-8 text-center text-sm text-muted-foreground">
          <p>
            {'2026 La Mie Doree. All rights reserved.'}
          </p>
        </div>
      </div>
    </footer>
  )
}
