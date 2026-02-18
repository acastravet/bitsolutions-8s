import {
  Server,
  Cloud,
  Layout,
  BrainCircuit,
  Gamepad2,
  Building2,
  Landmark,
  ShoppingCart,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const services = [
  {
    icon: Server,
    title: "Backend Engineering",
    description:
      "Enterprise-grade Java & Scala backends built for throughput, resilience, and maintainability.",
    bullets: [
      "Spring Boot, Akka, Play Framework",
      "Microservices & event-driven architecture",
      "REST, gRPC, GraphQL APIs",
      "Apache Kafka & stream processing",
    ],
    tags: ["Java", "Scala", "Spring", "Akka", "Kafka"],
  },
  {
    icon: Cloud,
    title: "Cloud & DevOps",
    description:
      "Automated infrastructure that scales on demand with observability built in from day one.",
    bullets: [
      "CI/CD pipelines (GitHub Actions, Jenkins)",
      "Docker & Kubernetes orchestration",
      "Terraform infrastructure-as-code",
      "AWS & GCP cloud architecture",
    ],
    tags: ["AWS", "GCP", "Docker", "K8s", "Terraform"],
  },
  {
    icon: BrainCircuit,
    title: "AI & Intelligent Automation",
    description:
      "Production-ready AI integrations that automate workflows, extract insights, and enhance decision-making.",
    bullets: [
      "LLM integration (OpenAI, Claude, open-source)",
      "RAG pipelines & vector search",
      "ML model serving & inference APIs",
      "Intelligent chatbots & document processing",
    ],
    tags: ["LLM", "RAG", "Python", "LangChain", "Vector DB"],
  },
  {
    icon: Layout,
    title: "Landing Pages & Frontend",
    description:
      "Conversion-focused, SEO-optimized landing pages that turn traffic into qualified leads.",
    bullets: [
      "Responsive mobile-first design",
      "SEO & Core Web Vitals optimization",
      "Conversion rate optimization & A/B testing",
      "Performance-tuned static & SSR builds",
    ],
    tags: ["Next.js", "React", "SEO", "CRO", "A/B"],
  },
]

const industries = [
  {
    icon: Gamepad2,
    title: "iGaming & Betting",
    description:
      "High-throughput backends handling millions of concurrent events with sub-second latency.",
  },
  {
    icon: Building2,
    title: "Construction & Real Estate",
    description:
      "Lead-generating landing pages and project management integrations for contractors.",
  },
  {
    icon: Landmark,
    title: "Fintech",
    description:
      "Secure, compliant financial backends with PCI-aware architectures and audit trails.",
  },
  {
    icon: ShoppingCart,
    title: "Ecommerce & SaaS",
    description:
      "Scalable storefronts, subscription billing, and multi-tenant platform backends.",
  },
]

export function Services() {
  return (
    <section
      id="services"
      className="border-t border-border/40 py-24"
      aria-labelledby="services-heading"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 max-w-2xl">
          <h2
            id="services-heading"
            className="text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl"
          >
            What We Build
          </h2>
          <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
            Full-spectrum engineering from backend architecture and AI automation to
            pixel-perfect landing pages, optimized for performance and conversion.
          </p>
        </div>

        {/* Core services */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <Card
              key={service.title}
              className="border-border/40 bg-card transition-colors hover:border-primary/30"
            >
              <CardHeader>
                <service.icon
                  className="mb-2 h-8 w-8 text-primary"
                  aria-hidden="true"
                />
                <CardTitle className="text-xl text-foreground">
                  {service.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {service.description}
                </p>
                <ul className="flex flex-col gap-2" role="list">
                  {service.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2 text-sm text-muted-foreground"
                    >
                      <span className="mt-1.5 block h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                      {bullet}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2">
                  {service.tags.map((tag) => (
                    <Badge
                      key={tag}
                      variant="secondary"
                      className="text-xs"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Industry solutions */}
        <div className="mt-20">
          <h3 className="mb-8 text-2xl font-bold tracking-tight text-foreground">
            Industry Solutions
          </h3>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {industries.map((industry) => (
              <div
                key={industry.title}
                className="flex flex-col gap-3 rounded-lg border border-border/40 bg-card p-6 transition-colors hover:border-primary/30"
              >
                <industry.icon
                  className="h-6 w-6 text-primary"
                  aria-hidden="true"
                />
                <h4 className="text-base font-semibold text-foreground">
                  {industry.title}
                </h4>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {industry.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
