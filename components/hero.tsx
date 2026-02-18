import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Shield, Zap, Lock, Globe } from "lucide-react"

export function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden pt-20"
      aria-labelledby="hero-heading"
    >
      {/* Background image */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="/images/hero-abstract.jpg"
          alt=""
          fill
          className="object-cover opacity-30"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-background/70" />
      </div>

      <div className="mx-auto w-full max-w-7xl px-6 py-24 lg:py-32">
        <div className="flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:gap-16">
          {/* Text content */}
          <div className="flex max-w-2xl flex-1 flex-col gap-6">
            <p className="text-sm font-medium uppercase tracking-widest text-primary">
              Backend Engineering &middot; AI &amp; Automation &middot; Cloud &middot; Web Design
            </p>
            <h1
              id="hero-heading"
              className="text-balance text-3xl font-bold leading-tight tracking-tight text-foreground md:text-4xl lg:text-5xl"
            >
              We Build the Systems Behind Your Fastest-Growing Products
            </h1>
            <p className="max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
              Reliable microservices, AI-powered automation, scalable cloud infrastructure,
              and landing pages that convert -- engineered by a team that ships production code every day.
            </p>

            <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
              <Button asChild size="lg">
                <Link href="#contact">Request a Free Technical Audit</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="#case-studies">See Case Studies</Link>
              </Button>
            </div>

            {/* Trust badges */}
            <div className="mt-4 flex flex-wrap items-center gap-6">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Shield className="h-4 w-4 text-primary" aria-hidden="true" />
                <span>GDPR Compliant</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Lock className="h-4 w-4 text-primary" aria-hidden="true" />
                <span>ISO-level Security</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Zap className="h-4 w-4 text-primary" aria-hidden="true" />
                <span>99.9% Uptime SLA</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Globe className="h-4 w-4 text-primary" aria-hidden="true" />
                <span>Nearshore &middot; Best Cost/Quality</span>
              </div>
            </div>
          </div>

          {/* Code snippet visual */}
          <div className="hidden flex-1 lg:block" aria-hidden="true">
            <div className="rounded-lg border border-border bg-card p-6">
              <div className="mb-4 flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-destructive/60" />
                <div className="h-3 w-3 rounded-full bg-chart-4/60" />
                <div className="h-3 w-3 rounded-full bg-primary/60" />
              </div>
              <pre className="overflow-hidden font-mono text-sm leading-relaxed">
                <code className="text-muted-foreground">
                  <span className="text-primary">{"object"}</span>{" BackendService {\n"}
                  {"  "}<span className="text-primary">{"def"}</span>{" processStream(\n"}
                  {"    events: "}<span className="text-foreground">{"Source[Event, NotUsed]"}</span>{"\n"}
                  {"  ): "}<span className="text-foreground">{"Future[Result]"}</span>{" = {\n"}
                  {"    events\n"}
                  {"      .via("}<span className="text-primary">{"validateFlow"}</span>{")\n"}
                  {"      .via("}<span className="text-primary">{"enrichFlow"}</span>{")\n"}
                  {"      .via("}<span className="text-primary">{"persistFlow"}</span>{")\n"}
                  {"      .runWith("}<span className="text-primary">{"Sink.seq"}</span>{")\n"}
                  {"  }\n"}
                  {"}"}
                </code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
