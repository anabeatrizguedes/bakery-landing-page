import { Clock, MapPin, Phone } from "lucide-react"

const hours = [
  { day: "Monday - Friday", time: "7:00 AM - 7:00 PM" },
  { day: "Saturday", time: "7:00 AM - 8:00 PM" },
  { day: "Sunday", time: "8:00 AM - 5:00 PM" },
]

export function Visit() {
  return (
    <section id="visit" className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent">
            Visit Us
          </p>
          <h2 className="mt-4 font-serif text-4xl text-foreground md:text-5xl text-balance">
            We would love to see you
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Drop by for a fresh loaf, a pastry, or simply a warm cup of coffee.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          <div className="flex flex-col items-center gap-4 rounded-lg border border-border bg-card p-8 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary">
              <MapPin className="h-5 w-5 text-accent" />
            </div>
            <h3 className="font-serif text-xl text-card-foreground">Location</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              42 Rue de la Boulangerie
              <br />
              Brooklyn, NY 11201
            </p>
          </div>

          <div className="flex flex-col items-center gap-4 rounded-lg border border-border bg-card p-8 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary">
              <Clock className="h-5 w-5 text-accent" />
            </div>
            <h3 className="font-serif text-xl text-card-foreground">Hours</h3>
            <div className="flex flex-col gap-2">
              {hours.map((h) => (
                <div key={h.day} className="text-sm text-muted-foreground">
                  <span className="font-medium text-card-foreground">{h.day}</span>
                  <br />
                  {h.time}
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col items-center gap-4 rounded-lg border border-border bg-card p-8 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary">
              <Phone className="h-5 w-5 text-accent" />
            </div>
            <h3 className="font-serif text-xl text-card-foreground">Contact</h3>
            <div className="flex flex-col gap-1 text-sm text-muted-foreground">
              <p>(718) 555-0142</p>
              <p>hello@lamiedoree.com</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
