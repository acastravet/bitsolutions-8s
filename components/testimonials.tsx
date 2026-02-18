import { Badge } from "@/components/ui/badge"
import { Quote } from "lucide-react"

const testimonials = [
  {
    quote:
      "Their Scala backend team reduced our P99 latency by 80% and handled a 10x traffic spike during our peak season without a single incident.",
    role: "VP of Engineering",
    industry: "iGaming",
  },
  {
    quote:
      "The landing page they built for our construction firm generates more qualified leads in a week than our old site did in a month. ROI was visible within 30 days.",
    role: "Marketing Director",
    industry: "Construction",
  },
  {
    quote:
      "Professional, responsive, and technically excellent. They delivered a PCI-compliant payment platform ahead of schedule and under budget.",
    role: "CTO",
    industry: "Fintech",
  },
]

export function Testimonials() {
  return (
    <section
      id="testimonials"
      className="border-t border-border/40 bg-secondary/30 py-24"
      aria-labelledby="testimonials-heading"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 max-w-2xl">
          <h2
            id="testimonials-heading"
            className="text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl"
          >
            Trusted by Enterprise Teams
          </h2>
          <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
            ISO-level security practices and privacy-first engineering trusted across
            iGaming, fintech, and construction.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((item, index) => (
            <figure
              key={index}
              className="flex flex-col gap-6 rounded-lg border border-border/40 bg-card p-8"
            >
              <Quote className="h-8 w-8 text-primary/40" aria-hidden="true" />
              <blockquote className="flex-1 text-base leading-relaxed text-foreground">
                {`"${item.quote}"`}
              </blockquote>
              <figcaption className="flex items-center gap-3 border-t border-border/40 pt-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                  {item.role[0]}
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="text-sm font-medium text-foreground">
                    {item.role}
                  </span>
                  <Badge variant="secondary" className="w-fit text-xs">
                    {item.industry}
                  </Badge>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
