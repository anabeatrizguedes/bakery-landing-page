import { Star } from "lucide-react"

const testimonials = [
  {
    quote: "The sourdough here is the best I have ever tasted. The crust, the crumb, the tang — absolutely perfect. We drive 30 minutes just for this bread.",
    name: "Sarah M.",
    role: "Regular since 2015",
  },
  {
    quote: "They made the most stunning cake for our wedding. Not only was it gorgeous, but every guest commented on how incredible it tasted. Truly exceptional.",
    name: "James & Olivia R.",
    role: "Wedding cake, 2024",
  },
  {
    quote: "Every morning starts with their croissants and a coffee. Flaky, buttery, warm. It is the little ritual that makes my entire day better.",
    name: "David L.",
    role: "Daily visitor",
  },
]

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-accent">
            Kind Words
          </p>
          <h2 className="mt-4 font-serif text-4xl text-foreground md:text-5xl text-balance">
            What our customers say
          </h2>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.name}
              className="flex flex-col gap-6 rounded-lg border border-border bg-card p-8"
            >
              <div className="flex gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-accent text-accent"
                  />
                ))}
              </div>
              <blockquote className="flex-1 text-card-foreground leading-relaxed">
                {`"${testimonial.quote}"`}
              </blockquote>
              <div className="border-t border-border pt-4">
                <p className="font-medium text-card-foreground">{testimonial.name}</p>
                <p className="text-sm text-muted-foreground">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
