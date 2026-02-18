import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { ArrowRight } from "lucide-react"

const posts = [
  {
    title: "Java Microservices Best Practices for High-Throughput Systems",
    description:
      "Proven patterns for building resilient, high-performance Java microservices that handle millions of daily transactions.",
    tags: ["Java", "Microservices", "Architecture"],
    href: "/blog/java-microservices-best-practices",
  },
  {
    title: "Scala vs Java for Reactive Backend Systems",
    description:
      "A practical comparison of Scala and Java for building reactive, non-blocking backend systems with Akka and Spring WebFlux.",
    tags: ["Scala", "Java", "Reactive"],
    href: "/blog/scala-vs-java-reactive",
  },
  {
    title: "How to Build a High-Converting Construction Landing Page",
    description:
      "Step-by-step guide to designing landing pages that generate qualified leads for construction and contracting businesses.",
    tags: ["Landing Pages", "SEO", "Construction"],
    href: "/blog/construction-landing-page",
  },
  {
    title: "Scaling Betting Platforms: Architecture & Reliability",
    description:
      "Architecture patterns for iGaming platforms that need to handle traffic spikes during live events without downtime.",
    tags: ["iGaming", "Scalability", "Kafka"],
    href: "/blog/scaling-betting-platforms",
  },
  {
    title: "Building RAG Pipelines for Enterprise Document Search",
    description:
      "A practical guide to building retrieval-augmented generation systems that make internal knowledge searchable and actionable.",
    tags: ["AI", "RAG", "LLM"],
    href: "/blog/rag-pipelines-enterprise",
  },
  {
    title: "Integrating LLMs into Existing Java Backends",
    description:
      "How to add AI-powered features like summarization, classification, and chatbots to production Java microservices without a full rewrite.",
    tags: ["AI", "Java", "LLM Integration"],
    href: "/blog/llm-java-backend-integration",
  },
]

export function BlogTeaser() {
  return (
    <section
      id="blog"
      className="border-t border-border/40 bg-secondary/30 py-24"
      aria-labelledby="blog-heading"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 max-w-2xl">
          <h2
            id="blog-heading"
            className="text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl"
          >
            Resources & Insights
          </h2>
          <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
            Technical deep-dives, architecture guides, and conversion optimization
            strategies from our engineering team.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <Link
              key={post.title}
              href={post.href}
              className="group flex flex-col gap-4 rounded-lg border border-border/40 bg-card p-6 transition-colors hover:border-primary/30"
            >
              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <Badge key={tag} variant="secondary" className="text-xs">
                    {tag}
                  </Badge>
                ))}
              </div>
              <h3 className="text-balance text-base font-semibold leading-snug text-foreground group-hover:text-primary">
                {post.title}
              </h3>
              <p className="flex-1 text-sm leading-relaxed text-muted-foreground">
                {post.description}
              </p>
              <span className="inline-flex items-center gap-1 text-sm font-medium text-primary">
                Read article
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
