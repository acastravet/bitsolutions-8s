import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight } from "lucide-react"

const cases = [
  {
    title: "High-Performance Betting Backend",
    metric: "50,000+ req/sec",
    industry: "iGaming",
    description:
      "Architected and deployed a horizontally scalable event-driven backend processing live betting odds and settlements across multiple markets with sub-100ms P99 latency.",
    tags: ["Scala", "Akka", "Kafka", "AWS", "Kubernetes"],
  },
  {
    title: "Conversion-Focused Construction Landing Page",
    metric: "+340% Leads",
    industry: "Construction",
    description:
      "Designed and built an SEO-optimized landing page suite for a mid-size contractor, resulting in a 340% increase in qualified lead submissions within 90 days.",
    tags: ["Next.js", "SEO", "CRO", "A/B Testing"],
  },
  {
    title: "Fintech Payment Processing Platform",
    metric: "99.99% Uptime",
    industry: "Fintech",
    description:
      "Built a PCI-compliant microservices platform handling multi-currency payment processing, reconciliation, and real-time fraud detection for a European fintech startup.",
    tags: ["Java", "Spring Boot", "gRPC", "GCP", "PostgreSQL"],
  },
  {
    title: "AI-Powered Document Processing Pipeline",
    metric: "85% Time Saved",
    industry: "SaaS",
    description:
      "Designed a RAG-based document intelligence system that automates extraction, classification, and summarization of thousands of contracts per day, reducing manual review time by 85%.",
    tags: ["LLM", "RAG", "Python", "Vector DB", "Kubernetes"],
  },
]

export function CaseStudies() {
  return (
    <section
      id="case-studies"
      className="border-t border-border/40 py-24"
      aria-labelledby="case-studies-heading"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <h2
              id="case-studies-heading"
              className="text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl"
            >
              Selected Work
            </h2>
            <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
              Anonymized case studies showcasing the impact of our engineering across industries.
            </p>
          </div>
          <Button asChild variant="outline" size="sm">
            <Link href="#contact">
              Request Full Case Studies
              <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {cases.map((item) => (
            <Card
              key={item.title}
              className="border-border/40 bg-card transition-colors hover:border-primary/30"
            >
              <CardHeader>
                <div className="mb-2 flex items-center gap-3">
                  <Badge variant="secondary" className="text-xs">
                    {item.industry}
                  </Badge>
                  <span className="text-sm font-semibold text-primary">
                    {item.metric}
                  </span>
                </div>
                <CardTitle className="text-lg text-foreground">
                  {item.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <Badge key={tag} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
