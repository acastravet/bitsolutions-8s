import {
  Search,
  PenTool,
  Code2,
  ShieldCheck,
  Rocket,
  Headphones,
} from "lucide-react"

const steps = [
  {
    icon: Search,
    title: "Discovery",
    description:
      "We audit your current stack, map business goals, and define scope with measurable KPIs.",
  },
  {
    icon: PenTool,
    title: "Architecture",
    description:
      "System design documents, API contracts, data models, and infrastructure blueprints reviewed with your team.",
  },
  {
    icon: Code2,
    title: "Implementation",
    description:
      "Agile sprints with continuous integration, code reviews, and weekly demos to keep you in the loop.",
  },
  {
    icon: ShieldCheck,
    title: "QA & Security",
    description:
      "Automated testing, penetration testing, performance benchmarks, and compliance checks before every release.",
  },
  {
    icon: Rocket,
    title: "Deployment",
    description:
      "Zero-downtime deployments with rollback strategies, monitoring dashboards, and alerting from day one.",
  },
  {
    icon: Headphones,
    title: "Support & Maintenance",
    description:
      "Ongoing SLA-backed support, proactive performance tuning, and iterative feature development.",
  },
]

const pricingModels = [
  { label: "Fixed Price", description: "Defined scope with predictable costs" },
  { label: "Retainer", description: "Dedicated capacity on a monthly basis" },
  { label: "Time & Materials", description: "Flexible scope with transparent billing" },
]

export function Process() {
  return (
    <section
      id="process"
      className="border-t border-border/40 bg-secondary/30 py-24"
      aria-labelledby="process-heading"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 max-w-2xl">
          <h2
            id="process-heading"
            className="text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl"
          >
            How We Work
          </h2>
          <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
            A structured, transparent process from first call to production and beyond.
          </p>
        </div>

        {/* Timeline */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {steps.map((step, index) => (
            <div key={step.title} className="flex gap-4">
              <div className="flex flex-col items-center">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-primary/30 bg-primary/10">
                  <step.icon className="h-5 w-5 text-primary" aria-hidden="true" />
                </div>
                {index < steps.length - 1 && (
                  <div className="hidden h-full w-px bg-border/40 lg:block" aria-hidden="true" />
                )}
              </div>
              <div className="flex flex-col gap-2 pb-8">
                <span className="text-xs font-medium uppercase tracking-wider text-primary">
                  Step {index + 1}
                </span>
                <h3 className="text-lg font-semibold text-foreground">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Pricing models */}
        <div className="mt-16 rounded-lg border border-border/40 bg-card p-8">
          <h3 className="mb-6 text-xl font-bold text-foreground">
            Flexible Engagement Models
          </h3>
          <div className="grid gap-6 sm:grid-cols-3">
            {pricingModels.map((model) => (
              <div key={model.label} className="flex flex-col gap-1">
                <span className="text-base font-semibold text-foreground">
                  {model.label}
                </span>
                <span className="text-sm text-muted-foreground">
                  {model.description}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
